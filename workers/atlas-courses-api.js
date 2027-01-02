/* =====================================================================
   ATLAS ACADEMY — Real Multi-Teacher Course Publishing API
   Runtime: Cloudflare Workers + Cloudflare D1 (SQLite)
   Strict server-side RBAC: admin | teacher | student | public
   ===================================================================== */

const ALLOWED_ORIGINS = [
  "https://seema-beep.github.io",
  "https://atlas-academy-manvik.web.app",
  "http://127.0.0.1:4567",
  "http://localhost:4567",
  "http://127.0.0.1:8787",
  "http://localhost:8787"
];

const SESSION_TTL_MS = 14 * 24 * 60 * 60 * 1000;
const ALLOWED_UPLOAD_MIMES = new Set(["image/png", "image/jpeg", "image/webp", "application/pdf"]);
const MAX_UPLOAD_BYTES = 1_500_000; // 1.5 MB per file in D1

function corsHeaders(req) {
  const origin = req.headers.get("Origin") || "";
  const okOrigin = ALLOWED_ORIGINS.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)
    ? origin
    : "https://seema-beep.github.io";
  return {
    "Access-Control-Allow-Origin": okOrigin,
    "Access-Control-Allow-Methods": "GET, POST, PATCH, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Admin-Setup-Code",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

function json(req, data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders(req) }
  });
}

function safeUrl(val) {
  const s = String(val || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s) || /^\/api\/uploads\/[a-zA-Z0-9_-]+$/.test(s)) return s;
  return "";
}

function uid(prefix = "id") {
  const bytes = new Uint8Array(10);
  crypto.getRandomValues(bytes);
  return `${prefix}_${Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("")}`;
}

async function sha256Hex(str) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

function timingSafeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function hashPassword(password, saltHex = null) {
  const saltBytes = saltHex ? hexToBytes(saltHex) : crypto.getRandomValues(new Uint8Array(16));
  const finalSaltHex = Array.from(saltBytes, b => b.toString(16).padStart(2, "0")).join("");
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: saltBytes, iterations: 100000, hash: "SHA-256" }, key, 256);
  const hashHex = Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, "0")).join("");
  return { saltHex: finalSaltHex, hashHex };
}

async function createSession(env, userId) {
  const rawBytes = crypto.getRandomValues(new Uint8Array(32));
  const token = Array.from(rawBytes, b => b.toString(16).padStart(2, "0")).join("");
  const tokenHash = await sha256Hex(token);
  const now = Date.now();
  await env.DB.prepare(
    "INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)"
  ).bind(tokenHash, userId, now + SESSION_TTL_MS, now).run();
  return token;
}

async function getAuthUser(req, env) {
  const auth = req.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) return null;
  const token = auth.slice(7).trim();
  if (token.length < 32) return null;
  const tokenHash = await sha256Hex(token);
  const row = await env.DB.prepare(
    `SELECT u.id, u.email, u.name, u.role, u.status, u.bio, u.expertise, u.avatar_url, u.created_at, s.expires_at
     FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ?`
  ).bind(tokenHash).first();
  if (!row) return null;
  if (row.expires_at < Date.now()) {
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
    return null;
  }
  if (row.status !== "active") return null;
  const { expires_at, ...publicUser } = row;
  return publicUser;
}

async function readJson(req) {
  try { return await req.json(); } catch { return null; }
}

function publicUserShape(u) {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role,
    status: u.status,
    bio: u.bio || "",
    expertise: u.expertise || "",
    avatar_url: u.avatar_url || "",
    created_at: u.created_at
  };
}

function base64ToUint8(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(req) });
    }

    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const method = req.method.toUpperCase();

    try {
      // Health & bootstrap status
      if (path === "/" || path === "/api/health") {
        const adm = await env.DB.prepare("SELECT COUNT(*) AS cnt FROM users WHERE role = 'admin'").first();
        const pub = await env.DB.prepare("SELECT COUNT(*) AS cnt FROM courses WHERE status = 'published'").first();
        return json(req, {
          ok: true,
          service: "atlas-courses-api",
          database: "cloudflare-d1",
          adminConfigured: Number(adm?.cnt || 0) > 0,
          adminBootstrapReady: Boolean(env.ADMIN_SETUP_CODE) && Number(adm?.cnt || 0) === 0,
          publishedCourses: Number(pub?.cnt || 0)
        });
      }

      /* ================= AUTH ================= */
      if (path === "/api/auth/register" && method === "POST") {
        const body = await readJson(req);
        const email = String(body?.email || "").trim().toLowerCase();
        const name = String(body?.name || "").trim().slice(0, 80);
        const password = String(body?.password || "");
        const role = body?.role === "teacher" ? "teacher" : body?.role === "student" ? "student" : null;
        if (!role) return json(req, { ok: false, error: "Only 'student' or 'teacher' registration is allowed." }, 403);
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(req, { ok: false, error: "Valid email is required." }, 400);
        if (name.length < 2) return json(req, { ok: false, error: "Full name is required." }, 400);
        if (password.length < 6) return json(req, { ok: false, error: "Password must be at least 6 characters." }, 400);

        const exists = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
        if (exists) return json(req, { ok: false, error: "An account with this email already exists." }, 409);

        const { saltHex, hashHex } = await hashPassword(password);
        const id = uid(role === "teacher" ? "tch" : "stu");
        const bio = String(body?.bio || "").slice(0, 600);
        const expertise = String(body?.expertise || "").slice(0, 160);
        const now = Date.now();
        await env.DB.prepare(
          "INSERT INTO users (id, email, name, role, password_hash, password_salt, status, bio, expertise, created_at) VALUES (?, ?, ?, ?, ?, ?, 'active', ?, ?, ?)"
        ).bind(id, email, name, role, hashHex, saltHex, bio, expertise, now).run();

        const token = await createSession(env, id);
        return json(req, {
          ok: true,
          token,
          user: { id, email, name, role, status: "active", bio, expertise, avatar_url: "", created_at: now }
        }, 201);
      }

      if (path === "/api/auth/admin-bootstrap" && method === "POST") {
        const adm = await env.DB.prepare("SELECT COUNT(*) AS cnt FROM users WHERE role = 'admin'").first();
        if (Number(adm?.cnt || 0) > 0) return json(req, { ok: false, error: "Administrator account already initialized." }, 403);
        if (!env.ADMIN_SETUP_CODE) return json(req, { ok: false, error: "ADMIN_SETUP_CODE secret is not configured in Cloudflare Workers yet." }, 503);

        const body = await readJson(req);
        const code = String(req.headers.get("X-Admin-Setup-Code") || body?.setupCode || "").trim();
        if (!timingSafeEqual(code, String(env.ADMIN_SETUP_CODE))) {
          return json(req, { ok: false, error: "Invalid administrator setup code." }, 403);
        }
        const email = String(body?.email || "worldofmanvik.management@gmail.com").trim().toLowerCase();
        const name = String(body?.name || "Manvik Talukdar").trim().slice(0, 80);
        const password = String(body?.password || "");
        if (password.length < 8) return json(req, { ok: false, error: "Admin password must be at least 8 characters." }, 400);

        const existing = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
        const { saltHex, hashHex } = await hashPassword(password);
        const now = Date.now();
        let id;
        if (existing) {
          id = existing.id;
          await env.DB.prepare("UPDATE users SET role='admin', name=?, password_hash=?, password_salt=?, status='active' WHERE id=?")
            .bind(name, hashHex, saltHex, id).run();
        } else {
          id = uid("adm");
          await env.DB.prepare(
            "INSERT INTO users (id, email, name, role, password_hash, password_salt, status, bio, expertise, created_at) VALUES (?, ?, ?, 'admin', ?, ?, 'active', 'Atlas Academy Administrator', 'Platform Administration', ?)"
          ).bind(id, email, name, hashHex, saltHex, now).run();
        }
        const token = await createSession(env, id);
        return json(req, { ok: true, token, user: { id, email, name, role: "admin", status: "active" } }, 201);
      }

      if (path === "/api/auth/login" && method === "POST") {
        const body = await readJson(req);
        const email = String(body?.email || "").trim().toLowerCase();
        const password = String(body?.password || "");
        if (!email || !password) return json(req, { ok: false, error: "Email and password required." }, 400);

        const row = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
        if (!row) return json(req, { ok: false, error: "Invalid email or password." }, 401);
        if (row.status !== "active") return json(req, { ok: false, error: "This account has been suspended by an administrator." }, 403);

        const { hashHex } = await hashPassword(password, row.password_salt);
        if (!timingSafeEqual(hashHex, row.password_hash)) {
          return json(req, { ok: false, error: "Invalid email or password." }, 401);
        }
        const token = await createSession(env, row.id);
        return json(req, { ok: true, token, user: publicUserShape(row) });
      }

      if (path === "/api/auth/logout" && method === "POST") {
        const auth = req.headers.get("Authorization") || "";
        if (auth.startsWith("Bearer ")) {
          const tokenHash = await sha256Hex(auth.slice(7).trim());
          await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
        }
        return json(req, { ok: true });
      }

      const user = await getAuthUser(req, env);

      if (path === "/api/auth/me" && method === "GET") {
        if (!user) return json(req, { ok: false, error: "Not authenticated." }, 401);
        return json(req, { ok: true, user });
      }

      if (path === "/api/profile" && method === "PATCH") {
        if (!user) return json(req, { ok: false, error: "Authentication required." }, 401);
        const body = await readJson(req);
        const name = String(body?.name ?? user.name).trim().slice(0, 80);
        const bio = String(body?.bio ?? user.bio).slice(0, 600);
        const expertise = String(body?.expertise ?? user.expertise).slice(0, 160);
        const avatar = safeUrl(body?.avatar_url ?? user.avatar_url);
        await env.DB.prepare("UPDATE users SET name=?, bio=?, expertise=?, avatar_url=? WHERE id=?")
          .bind(name || user.name, bio, expertise, avatar, user.id).run();
        return json(req, { ok: true, user: { ...user, name: name || user.name, bio, expertise, avatar_url: avatar } });
      }

      /* ================= PUBLIC COURSE MARKETPLACE ================= */
      if (path === "/api/courses/public" && method === "GET") {
        const q = (url.searchParams.get("q") || "").trim().toLowerCase();
        const subject = (url.searchParams.get("subject") || "").trim().toLowerCase();
        const grade = (url.searchParams.get("grade") || "").trim().toLowerCase();
        const diff = (url.searchParams.get("difficulty") || "").trim().toLowerCase();
        const featuredOnly = url.searchParams.get("featured") === "1";

        const rows = (await env.DB.prepare(
          `SELECT c.*, u.name AS teacher_name, u.bio AS teacher_bio, u.expertise AS teacher_expertise, u.avatar_url AS teacher_avatar,
                  (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS lesson_count,
                  (SELECT COUNT(*) FROM modules m WHERE m.course_id = c.id) AS module_count,
                  (SELECT COUNT(*) FROM enrollments e WHERE e.course_id = c.id) AS enrollment_count
           FROM courses c JOIN users u ON u.id = c.teacher_id
           WHERE c.status = 'published'
           ORDER BY c.featured DESC, c.published_at DESC`
        ).all()).results || [];

        const filtered = rows.filter(c => {
          if (featuredOnly && !c.featured) return false;
          if (subject && subject !== "all" && c.subject.toLowerCase() !== subject) return false;
          if (grade && grade !== "all" && c.grade_level.toLowerCase() !== grade) return false;
          if (diff && diff !== "all" && c.difficulty.toLowerCase() !== diff) return false;
          if (q && !(c.title + " " + c.description + " " + c.subject + " " + c.teacher_name).toLowerCase().includes(q)) return false;
          return true;
        });
        return json(req, { ok: true, courses: filtered });
      }

      // Single course viewer (respects draft/pending visibility + preview gating!)
      const singleCourseM = path.match(/^\/api\/courses\/([a-zA-Z0-9_-]+)$/);
      if (singleCourseM && method === "GET") {
        const courseId = singleCourseM[1];
        const course = await env.DB.prepare(
          `SELECT c.*, u.name AS teacher_name, u.bio AS teacher_bio, u.expertise AS teacher_expertise, u.avatar_url AS teacher_avatar
           FROM courses c JOIN users u ON u.id = c.teacher_id WHERE c.id = ?`
        ).bind(courseId).first();
        if (!course) return json(req, { ok: false, error: "Course not found." }, 404);

        const isOwner = user && user.id === course.teacher_id;
        const isAdmin = user && user.role === "admin";
        if (course.status !== "published" && !isOwner && !isAdmin) {
          return json(req, { ok: false, error: "This course is not publicly available." }, 403);
        }

        const enrollment = user ? await env.DB.prepare("SELECT id FROM enrollments WHERE user_id = ? AND course_id = ?").bind(user.id, courseId).first() : null;
        const canAccessAll = Boolean(isOwner || isAdmin || enrollment);

        const mods = (await env.DB.prepare("SELECT * FROM modules WHERE course_id = ? ORDER BY sort_order ASC, created_at ASC").bind(courseId).all()).results || [];
        const allLessons = (await env.DB.prepare("SELECT * FROM lessons WHERE course_id = ? ORDER BY sort_order ASC, created_at ASC").bind(courseId).all()).results || [];
        const completedRows = user ? (await env.DB.prepare("SELECT lesson_id FROM lesson_progress WHERE user_id = ? AND course_id = ?").bind(user.id, courseId).all()).results || [] : [];
        const completedSet = new Set(completedRows.map(r => r.lesson_id));

        const modulesOut = mods.map(m => ({
          ...m,
          lessons: allLessons.filter(l => l.module_id === m.id).map(l => {
            const unlocked = canAccessAll || Boolean(l.is_preview);
            if (!unlocked) {
              return { id: l.id, module_id: l.module_id, title: l.title, lesson_type: l.lesson_type, is_preview: 0, sort_order: l.sort_order, locked: true };
            }
            return { ...l, locked: false, completed: completedSet.has(l.id) };
          })
        }));

        return json(req, {
          ok: true,
          course,
          enrolled: Boolean(enrollment),
          canAccessAll,
          completedCount: completedSet.size,
          totalLessons: allLessons.length,
          modules: modulesOut
        });
      }

      /* ================= STUDENT ENROL & PROGRESS ================= */
      const enrollM = path.match(/^\/api\/courses\/([a-zA-Z0-9_-]+)\/enroll$/);
      if (enrollM && method === "POST") {
        if (!user) return json(req, { ok: false, error: "Please sign in to enrol in this course." }, 401);
        const courseId = enrollM[1];
        const course = await env.DB.prepare("SELECT id, status FROM courses WHERE id = ?").bind(courseId).first();
        if (!course || course.status !== "published") return json(req, { ok: false, error: "Course is not published for enrolment." }, 404);
        await env.DB.prepare("INSERT OR IGNORE INTO enrollments (id, user_id, course_id, enrolled_at) VALUES (?, ?, ?, ?)")
          .bind(uid("enr"), user.id, courseId, Date.now()).run();
        return json(req, { ok: true, enrolled: true });
      }

      if (path === "/api/student/enrollments" && method === "GET") {
        if (!user) return json(req, { ok: false, error: "Authentication required." }, 401);
        const rows = (await env.DB.prepare(
          `SELECT c.id, c.title, c.cover_url, c.subject, c.grade_level, c.difficulty, c.duration, u.name AS teacher_name, e.enrolled_at,
                  (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS total_lessons,
                  (SELECT COUNT(*) FROM lesson_progress lp WHERE lp.course_id = c.id AND lp.user_id = e.user_id) AS completed_lessons
           FROM enrollments e
           JOIN courses c ON c.id = e.course_id
           JOIN users u ON u.id = c.teacher_id
           WHERE e.user_id = ?
           ORDER BY e.enrolled_at DESC`
        ).bind(user.id).all()).results || [];
        return json(req, { ok: true, enrollments: rows });
      }

      const progM = path.match(/^\/api\/courses\/([a-zA-Z0-9_-]+)\/lessons\/([a-zA-Z0-9_-]+)\/complete$/);
      if (progM && method === "POST") {
        if (!user) return json(req, { ok: false, error: "Sign in to save personal progress." }, 401);
        const [, courseId, lessonId] = progM;
        const body = await readJson(req);
        const markDone = body?.completed !== false;
        const lesson = await env.DB.prepare("SELECT id FROM lessons WHERE id = ? AND course_id = ?").bind(lessonId, courseId).first();
        if (!lesson) return json(req, { ok: false, error: "Lesson not found." }, 404);
        if (markDone) {
          await env.DB.prepare("INSERT OR IGNORE INTO enrollments (id, user_id, course_id, enrolled_at) VALUES (?, ?, ?, ?)")
            .bind(uid("enr"), user.id, courseId, Date.now()).run();
          await env.DB.prepare("INSERT OR REPLACE INTO lesson_progress (user_id, course_id, lesson_id, completed_at) VALUES (?, ?, ?, ?)")
            .bind(user.id, courseId, lessonId, Date.now()).run();
        } else {
          await env.DB.prepare("DELETE FROM lesson_progress WHERE user_id = ? AND lesson_id = ?").bind(user.id, lessonId).run();
        }
        return json(req, { ok: true, completed: markDone });
      }

      /* ================= FILE UPLOADS (STRICT MIME & RBAC) ================= */
      if (path === "/api/uploads" && method === "POST") {
        if (!user || !["teacher", "admin"].includes(user.role)) {
          return json(req, { ok: false, error: "Only teachers or administrators can upload course resources." }, 403);
        }
        const body = await readJson(req);
        const mime = String(body?.mime_type || "").toLowerCase();
        const filename = String(body?.filename || "file").replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
        const b64 = String(body?.data_b64 || "").replace(/^data:[^;]+;base64,/, "");
        const courseId = String(body?.course_id || "");
        const isPublic = body?.is_public ? 1 : 0;

        if (!ALLOWED_UPLOAD_MIMES.has(mime)) {
          return json(req, { ok: false, error: "Allowed file types: PNG, JPG, WebP, or PDF." }, 400);
        }
        const approxBytes = Math.floor((b64.length * 3) / 4);
        if (!b64 || approxBytes > MAX_UPLOAD_BYTES) {
          return json(req, { ok: false, error: "File exceeds 1.5 MB limit (use YouTube/Drive URL for larger files)." }, 400);
        }
        if (courseId) {
          const c = await env.DB.prepare("SELECT teacher_id FROM courses WHERE id = ?").bind(courseId).first();
          if (c && c.teacher_id !== user.id && user.role !== "admin") {
            return json(req, { ok: false, error: "Cannot attach files to another teacher's course." }, 403);
          }
        }
        const id = uid("upl");
        await env.DB.prepare(
          "INSERT INTO uploads (id, owner_id, course_id, filename, mime_type, size_bytes, data_b64, is_public, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
        ).bind(id, user.id, courseId, filename, mime, approxBytes, b64, isPublic, Date.now()).run();
        return json(req, { ok: true, id, url: `/api/uploads/${id}`, filename, mime_type: mime, size_bytes: approxBytes }, 201);
      }

      const uplGetM = path.match(/^\/api\/uploads\/([a-zA-Z0-9_-]+)$/);
      if (uplGetM && method === "GET") {
        const up = await env.DB.prepare("SELECT * FROM uploads WHERE id = ?").bind(uplGetM[1]).first();
        if (!up) return json(req, { ok: false, error: "File not found." }, 404);
        if (!up.is_public) {
          if (!user) return json(req, { ok: false, error: "Authentication required for this resource." }, 401);
          const isOwnerOrAdmin = user.id === up.owner_id || user.role === "admin";
          const enrolled = up.course_id
            ? await env.DB.prepare("SELECT id FROM enrollments WHERE user_id = ? AND course_id = ?").bind(user.id, up.course_id).first()
            : null;
          if (!isOwnerOrAdmin && !enrolled) return json(req, { ok: false, error: "Access denied." }, 403);
        }
        const bytes = base64ToUint8(up.data_b64);
        return new Response(bytes, {
          status: 200,
          headers: {
            "Content-Type": up.mime_type,
            "X-Content-Type-Options": "nosniff",
            "Content-Disposition": `inline; filename="${up.filename}"`,
            "Cache-Control": up.is_public ? "public, max-age=86400" : "private, max-age=600",
            ...corsHeaders(req)
          }
        });
      }

      /* ================= TEACHER STUDIO (STRICT OWNER RBAC) ================= */
      if (path.startsWith("/api/teacher/")) {
        if (!user || !["teacher", "admin"].includes(user.role)) {
          return json(req, { ok: false, error: "Teacher account required." }, 403);
        }

        if (path === "/api/teacher/courses" && method === "GET") {
          const rows = (await env.DB.prepare(
            `SELECT c.*,
                    (SELECT COUNT(*) FROM modules m WHERE m.course_id = c.id) AS module_count,
                    (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS lesson_count,
                    (SELECT COUNT(*) FROM enrollments e WHERE e.course_id = c.id) AS enrollment_count,
                    (SELECT COUNT(DISTINCT lp.user_id) FROM lesson_progress lp WHERE lp.course_id = c.id) AS active_learners,
                    (SELECT COUNT(*) FROM lesson_progress lp WHERE lp.course_id = c.id) AS total_completions
             FROM courses c
             WHERE c.teacher_id = ?
             ORDER BY c.updated_at DESC`
          ).bind(user.id).all()).results || [];
          return json(req, { ok: true, courses: rows });
        }

        if (path === "/api/teacher/courses" && method === "POST") {
          const b = await readJson(req);
          const title = String(b?.title || "").trim().slice(0, 140);
          const subject = String(b?.subject || "").trim().slice(0, 60);
          const grade_level = String(b?.grade_level || "").trim().slice(0, 40);
          const description = String(b?.description || "").trim().slice(0, 2000);
          if (title.length < 3 || !subject || !grade_level || description.length < 10) {
            return json(req, { ok: false, error: "Title, subject, grade level, and description (10+ chars) are required." }, 400);
          }
          const diff = ["Beginner", "Intermediate", "Advanced"].includes(b?.difficulty) ? b.difficulty : "Beginner";
          const id = uid("crs");
          const now = Date.now();
          // SECURITY: ALWAYS forces status='draft' and featured=0 — teachers cannot self-publish!
          await env.DB.prepare(
            `INSERT INTO courses (id, teacher_id, title, cover_url, subject, category, grade_level, description, difficulty, duration, objectives, language, status, featured, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft', 0, ?, ?)`
          ).bind(
            id, user.id, title, safeUrl(b?.cover_url), subject,
            String(b?.category || "Academic").slice(0, 50), grade_level, description, diff,
            String(b?.duration || "Self-paced").slice(0, 60),
            String(b?.objectives || "").slice(0, 1200),
            String(b?.language || "English").slice(0, 40),
            now, now
          ).run();
          return json(req, { ok: true, id, status: "draft" }, 201);
        }

        const tcM = path.match(/^\/api\/teacher\/courses\/([a-zA-Z0-9_-]+)$/);
        if (tcM && (method === "PATCH" || method === "DELETE")) {
          const courseId = tcM[1];
          const course = await env.DB.prepare("SELECT * FROM courses WHERE id = ?").bind(courseId).first();
          if (!course) return json(req, { ok: false, error: "Course not found." }, 404);
          if (course.teacher_id !== user.id && user.role !== "admin") {
            return json(req, { ok: false, error: "You can only modify your own courses." }, 403);
          }
          if (method === "DELETE") {
            await env.DB.prepare("DELETE FROM courses WHERE id = ?").bind(courseId).run();
            return json(req, { ok: true });
          }
          const b = await readJson(req);
          const diff = ["Beginner", "Intermediate", "Advanced"].includes(b?.difficulty) ? b.difficulty : course.difficulty;
          // Teachers CANNOT change status, featured, teacher_id, or admin_feedback directly!
          await env.DB.prepare(
            `UPDATE courses SET title=?, cover_url=?, subject=?, category=?, grade_level=?, description=?, difficulty=?, duration=?, objectives=?, language=?, updated_at=?
             WHERE id=?`
          ).bind(
            String(b?.title ?? course.title).trim().slice(0, 140),
            safeUrl(b?.cover_url ?? course.cover_url),
            String(b?.subject ?? course.subject).trim().slice(0, 60),
            String(b?.category ?? course.category).slice(0, 50),
            String(b?.grade_level ?? course.grade_level).slice(0, 40),
            String(b?.description ?? course.description).slice(0, 2000),
            diff,
            String(b?.duration ?? course.duration).slice(0, 60),
            String(b?.objectives ?? course.objectives).slice(0, 1200),
            String(b?.language ?? course.language).slice(0, 40),
            Date.now(),
            courseId
          ).run();
          return json(req, { ok: true });
        }

        const subM = path.match(/^\/api\/teacher\/courses\/([a-zA-Z0-9_-]+)\/submit$/);
        if (subM && method === "POST") {
          const courseId = subM[1];
          const course = await env.DB.prepare("SELECT * FROM courses WHERE id = ?").bind(courseId).first();
          if (!course) return json(req, { ok: false, error: "Course not found." }, 404);
          if (course.teacher_id !== user.id && user.role !== "admin") {
            return json(req, { ok: false, error: "Forbidden." }, 403);
          }
          const lc = await env.DB.prepare("SELECT COUNT(*) AS cnt FROM lessons WHERE course_id = ?").bind(courseId).first();
          if (Number(lc?.cnt || 0) < 1) {
            return json(req, { ok: false, error: "Add at least 1 module and 1 lesson before submitting for review." }, 400);
          }
          await env.DB.prepare("UPDATE courses SET status='pending_review', updated_at=? WHERE id=?").bind(Date.now(), courseId).run();
          return json(req, { ok: true, status: "pending_review" });
        }

        // Add Module
        const addModM = path.match(/^\/api\/teacher\/courses\/([a-zA-Z0-9_-]+)\/modules$/);
        if (addModM && method === "POST") {
          const courseId = addModM[1];
          const course = await env.DB.prepare("SELECT teacher_id FROM courses WHERE id = ?").bind(courseId).first();
          if (!course) return json(req, { ok: false, error: "Course not found." }, 404);
          if (course.teacher_id !== user.id && user.role !== "admin") return json(req, { ok: false, error: "Forbidden." }, 403);
          const b = await readJson(req);
          const title = String(b?.title || "").trim().slice(0, 140);
          if (!title) return json(req, { ok: false, error: "Module title required." }, 400);
          const mx = await env.DB.prepare("SELECT COALESCE(MAX(sort_order), -1) AS mx FROM modules WHERE course_id = ?").bind(courseId).first();
          const id = uid("mod");
          await env.DB.prepare("INSERT INTO modules (id, course_id, title, description, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?)")
            .bind(id, courseId, title, String(b?.description || "").slice(0, 600), Number(mx?.mx ?? -1) + 1, Date.now()).run();
          return json(req, { ok: true, id }, 201);
        }

        // Update/Delete Module
        const modM = path.match(/^\/api\/teacher\/modules\/([a-zA-Z0-9_-]+)$/);
        if (modM && (method === "PATCH" || method === "DELETE")) {
          const mod = await env.DB.prepare("SELECT m.*, c.teacher_id FROM modules m JOIN courses c ON c.id = m.course_id WHERE m.id = ?").bind(modM[1]).first();
          if (!mod) return json(req, { ok: false, error: "Module not found." }, 404);
          if (mod.teacher_id !== user.id && user.role !== "admin") return json(req, { ok: false, error: "Forbidden." }, 403);
          if (method === "DELETE") {
            await env.DB.prepare("DELETE FROM modules WHERE id = ?").bind(mod.id).run();
            return json(req, { ok: true });
          }
          const b = await readJson(req);
          await env.DB.prepare("UPDATE modules SET title=?, description=?, sort_order=? WHERE id=?")
            .bind(String(b?.title ?? mod.title).slice(0, 140), String(b?.description ?? mod.description).slice(0, 600), Number(b?.sort_order ?? mod.sort_order), mod.id).run();
          return json(req, { ok: true });
        }

        // Add Lesson
        const addLesM = path.match(/^\/api\/teacher\/modules\/([a-zA-Z0-9_-]+)\/lessons$/);
        if (addLesM && method === "POST") {
          const mod = await env.DB.prepare("SELECT m.id, m.course_id, c.teacher_id FROM modules m JOIN courses c ON c.id = m.course_id WHERE m.id = ?").bind(addLesM[1]).first();
          if (!mod) return json(req, { ok: false, error: "Module not found." }, 404);
          if (mod.teacher_id !== user.id && user.role !== "admin") return json(req, { ok: false, error: "Forbidden." }, 403);
          const b = await readJson(req);
          const validTypes = ["video", "pdf", "notes", "image", "quiz", "assignment", "practice", "resource"];
          const ltype = validTypes.includes(b?.lesson_type) ? b.lesson_type : "notes";
          const title = String(b?.title || "").trim().slice(0, 140);
          if (!title) return json(req, { ok: false, error: "Lesson title required." }, 400);
          const mx = await env.DB.prepare("SELECT COALESCE(MAX(sort_order), -1) AS mx FROM lessons WHERE module_id = ?").bind(mod.id).first();
          const id = uid("les");
          await env.DB.prepare(
            "INSERT INTO lessons (id, module_id, course_id, title, lesson_type, is_preview, content_text, media_url, quiz_json, resource_name, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
          ).bind(
            id, mod.id, mod.course_id, title, ltype, b?.is_preview ? 1 : 0,
            String(b?.content_text || "").slice(0, 12000),
            safeUrl(b?.media_url),
            String(b?.quiz_json || "").slice(0, 8000),
            String(b?.resource_name || "").slice(0, 100),
            Number(mx?.mx ?? -1) + 1, Date.now()
          ).run();
          return json(req, { ok: true, id }, 201);
        }

        // Update/Delete Lesson
        const lesM = path.match(/^\/api\/teacher\/lessons\/([a-zA-Z0-9_-]+)$/);
        if (lesM && (method === "PATCH" || method === "DELETE")) {
          const les = await env.DB.prepare("SELECT l.*, c.teacher_id FROM lessons l JOIN courses c ON c.id = l.course_id WHERE l.id = ?").bind(lesM[1]).first();
          if (!les) return json(req, { ok: false, error: "Lesson not found." }, 404);
          if (les.teacher_id !== user.id && user.role !== "admin") return json(req, { ok: false, error: "Forbidden." }, 403);
          if (method === "DELETE") {
            await env.DB.prepare("DELETE FROM lessons WHERE id = ?").bind(les.id).run();
            return json(req, { ok: true });
          }
          const b = await readJson(req);
          await env.DB.prepare(
            "UPDATE lessons SET title=?, is_preview=?, content_text=?, media_url=?, quiz_json=?, resource_name=?, sort_order=? WHERE id=?"
          ).bind(
            String(b?.title ?? les.title).slice(0, 140),
            b?.is_preview !== undefined ? (b.is_preview ? 1 : 0) : les.is_preview,
            String(b?.content_text ?? les.content_text).slice(0, 12000),
            safeUrl(b?.media_url ?? les.media_url),
            String(b?.quiz_json ?? les.quiz_json).slice(0, 8000),
            String(b?.resource_name ?? les.resource_name).slice(0, 100),
            Number(b?.sort_order ?? les.sort_order),
            les.id
          ).run();
          return json(req, { ok: true });
        }

        return json(req, { ok: false, error: "Unknown teacher route." }, 404);
      }

      /* ================= ADMINISTRATOR CONTROL CENTRE ================= */
      if (path.startsWith("/api/admin/")) {
        if (!user || user.role !== "admin") {
          return json(req, { ok: false, error: "Administrator privileges required." }, 403);
        }

        if (path === "/api/admin/courses" && method === "GET") {
          const rows = (await env.DB.prepare(
            `SELECT c.*, u.name AS teacher_name, u.email AS teacher_email,
                    (SELECT COUNT(*) FROM modules m WHERE m.course_id = c.id) AS module_count,
                    (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS lesson_count,
                    (SELECT COUNT(*) FROM enrollments e WHERE e.course_id = c.id) AS enrollment_count
             FROM courses c JOIN users u ON u.id = c.teacher_id
             ORDER BY CASE c.status WHEN 'pending_review' THEN 0 WHEN 'published' THEN 1 WHEN 'draft' THEN 2 ELSE 3 END, c.updated_at DESC`
          ).all()).results || [];
          return json(req, { ok: true, courses: rows });
        }

        const revM = path.match(/^\/api\/admin\/courses\/([a-zA-Z0-9_-]+)\/review$/);
        if (revM && method === "POST") {
          const b = await readJson(req);
          const action = String(b?.action || "");
          const feedback = String(b?.feedback || "").slice(0, 1000);
          const courseId = revM[1];
          const course = await env.DB.prepare("SELECT * FROM courses WHERE id = ?").bind(courseId).first();
          if (!course) return json(req, { ok: false, error: "Course not found." }, 404);

          if (action === "approve") {
            await env.DB.prepare("UPDATE courses SET status='published', admin_feedback=?, published_at=?, updated_at=? WHERE id=?")
              .bind(feedback || "Approved and published on Atlas Academy!", Date.now(), Date.now(), courseId).run();
            await env.DB.prepare("UPDATE uploads SET is_public=1 WHERE course_id=?").bind(courseId).run();
          } else if (action === "reject") {
            await env.DB.prepare("UPDATE courses SET status='rejected', admin_feedback=?, featured=0, updated_at=? WHERE id=?")
              .bind(feedback || "Please revise content and resubmit.", Date.now(), courseId).run();
          } else if (action === "unpublish") {
            await env.DB.prepare("UPDATE courses SET status='unpublished', admin_feedback=?, featured=0, updated_at=? WHERE id=?")
              .bind(feedback || "Unpublished by administrator.", Date.now(), courseId).run();
          } else if (action === "feature") {
            await env.DB.prepare("UPDATE courses SET featured=1, updated_at=? WHERE id=?").bind(Date.now(), courseId).run();
          } else if (action === "unfeature") {
            await env.DB.prepare("UPDATE courses SET featured=0, updated_at=? WHERE id=?").bind(Date.now(), courseId).run();
          } else {
            return json(req, { ok: false, error: "Invalid review action." }, 400);
          }
          return json(req, { ok: true, action });
        }

        const admDelM = path.match(/^\/api\/admin\/courses\/([a-zA-Z0-9_-]+)$/);
        if (admDelM && method === "DELETE") {
          await env.DB.prepare("DELETE FROM courses WHERE id = ?").bind(admDelM[1]).run();
          return json(req, { ok: true });
        }

        if (path === "/api/admin/users" && method === "GET") {
          const rows = (await env.DB.prepare(
            `SELECT u.id, u.email, u.name, u.role, u.status, u.expertise, u.created_at,
                    (SELECT COUNT(*) FROM courses c WHERE c.teacher_id = u.id) AS course_count,
                    (SELECT COUNT(*) FROM enrollments e WHERE e.user_id = u.id) AS enrollment_count
             FROM users u ORDER BY u.created_at DESC`
          ).all()).results || [];
          return json(req, { ok: true, users: rows });
        }

        const usrStM = path.match(/^\/api\/admin\/users\/([a-zA-Z0-9_-]+)\/status$/);
        if (usrStM && method === "POST") {
          const b = await readJson(req);
          const status = b?.status === "suspended" ? "suspended" : "active";
          if (usrStM[1] === user.id) return json(req, { ok: false, error: "Cannot suspend your own admin account." }, 400);
          await env.DB.prepare("UPDATE users SET status=? WHERE id=?").bind(status, usrStM[1]).run();
          if (status === "suspended") {
            await env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(usrStM[1]).run();
          }
          return json(req, { ok: true, status });
        }

        return json(req, { ok: false, error: "Unknown admin route." }, 404);
      }

      return json(req, { ok: false, error: "Endpoint not found." }, 404);
    } catch (err) {
      return json(req, { ok: false, error: "Server error", detail: String(err?.message || err).slice(0, 200) }, 500);
    }
  }
};
