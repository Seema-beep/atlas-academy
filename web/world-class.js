/* =====================================================================
   ATLAS ACADEMY — WORLD-CLASS EDITION
   1. Floating 3D Monument Widget (subtle hover badge + quick opener!)
   2. Lab #14: Interactive 3D World Monuments Explorer (6 rotating 3D models!)
   3. Floating Talking AI Robot ("KAI-9") with blinking eyes, waving arm,
      glowing antenna & lip-sync animated mouth whenever AI Chat talks!
   ===================================================================== */

(() => {
  const MONUMENTS = [
    { id: "taj", name: "Taj Mahal", country: "Agra, India 🇮🇳", year: "1632–1653", color: "#fde047", fact: "White marble Mughal masterpiece engineered with outward-leaning minarets so they fall away from the tomb during earthquakes." },
    { id: "eiffel", name: "Eiffel Tower", country: "Paris, France 🇫🇷", year: "1889", color: "#38bdf8", fact: "330 m wrought-iron lattice tower; expands ~15 cm taller in summer heat due to thermal expansion!" },
    { id: "pyramid", name: "Great Pyramid of Giza", country: "Giza, Egypt 🇪🇬", year: "~2560 BCE", color: "#f59e0b", fact: "Built from ~2.3 million stone blocks aligned with remarkable accuracy to true north." },
    { id: "colosseum", name: "Roman Colosseum", country: "Rome, Italy 🇮🇹", year: "80 CE", color: "#fb7185", fact: "Elliptical amphitheater using Roman arches & concrete to seat 50,000+ spectators efficiently." },
    { id: "burj", name: "Burj Khalifa", country: "Dubai, UAE 🇦🇪", year: "2010", color: "#67e8f9", fact: "World's tallest skyscraper (828 m); its stepped Y-shaped setbacks confuse swirling wind vortices!" },
    { id: "liberty", name: "Statue of Liberty", country: "New York, USA 🇺🇸", year: "1886", color: "#34d399", fact: "Copper skin (~2.4 mm thick) oxidized green into a protective patina atop an iron skeleton by Eiffel." },
    { id: "indiagate", name: "India Gate", country: "New Delhi, India 🇮🇳", year: "1931", color: "#fb923c", fact: "42 m Bharatpur sandstone triumphal arch along Kartavya Path honoring soldiers of the British Indian Army." },
    { id: "bigben", name: "Big Ben (Elizabeth Tower)", country: "London, UK 🇬🇧", year: "1859", color: "#a78bfa", fact: "96 m Gothic Revival clock tower whose 4 illuminated dials measure 7 m wide; tuned with pennies on the pendulum!" },
    { id: "opera", name: "Sydney Opera House", country: "Sydney, Australia 🇦🇺", year: "1973", color: "#38bdf8", fact: "Jørn Utzon's iconic interlocking spherical roof shells are clad in over 1 million self-cleaning glossy tiles." },
    { id: "pisa", name: "Leaning Tower of Pisa", country: "Pisa, Italy 🇮🇹", year: "1173–1372", color: "#facc15", fact: "Soft alluvial soil caused its iconic ~3.97° tilt; engineers stabilized its center of gravity to stand safely for centuries." },
    { id: "christ", name: "Christ the Redeemer", country: "Rio de Janeiro, Brazil 🇧🇷", year: "1931", color: "#6ee7b7", fact: "30 m Art Deco statue with a 28 m arm span crafted from reinforced concrete and millions of soapstone mosaic tiles." },
    { id: "greatwall", name: "Great Wall Watchtower", country: "China 🇨🇳", year: "220 BCE–1644 CE", color: "#f87171", fact: "Stretches over 21,000 km with stone signal towers that sent smoke/fire messages across mountain ridges!" },
    { id: "qutub", name: "Qutub Minar", country: "New Delhi, India 🇮🇳", year: "1199–1368", color: "#fb923c", fact: "72.5 m tall UNESCO red sandstone minaret — India's tallest brick minaret with 379 spiral steps inside!" },
    { id: "hawamahal", name: "Hawa Mahal", country: "Jaipur, India 🇮🇳", year: "1799", color: "#f472b6", fact: "'Palace of Winds' features 953 carved jharokha lattice windows that naturally cool Jaipur air via the Venturi effect!" },
    { id: "unity", name: "Statue of Unity", country: "Gujarat, India 🇮🇳", year: "2018", color: "#fde047", fact: "World's tallest statue at 182 m, honoring Sardar Vallabhbhai Patel with two high-speed elevators inside the legs!" },
    { id: "gateway", name: "Gateway of India", country: "Mumbai, India 🇮🇳", year: "1924", color: "#f59e0b", fact: "26 m basalt Indo-Saracenic arch overlooking the Arabian Sea with 4 carved corner turrets." },
    { id: "sanchi", name: "Sanchi Stupa", country: "Madhya Pradesh, India 🇮🇳", year: "~3rd c. BCE", color: "#facc15", fact: "One of India's oldest stone structures commissioned by Emperor Ashoka with four richly carved gateway toranas." },
    { id: "goldengate", name: "Golden Gate Bridge", country: "San Francisco, USA 🇺🇸", year: "1937", color: "#ef4444", fact: "2,737 m suspension bridge painted 'International Orange' with steel cables carrying 129,000 tonnes of load!" },
    { id: "stonehenge", name: "Stonehenge", country: "Wiltshire, UK 🇬🇧", year: "~3000 BCE", color: "#cbd5e1", fact: "Prehistoric ring of massive standing trilithons aligned precisely with the summer and winter solstice sunrise!" },
    { id: "petra", name: "Petra Treasury (Al-Khazneh)", country: "Petra, Jordan 🇯🇴", year: "~1st c. CE", color: "#fb7185", fact: "Carved straight into rose-red sandstone cliffs by Nabataean engineers with classical columns and hidden aqueducts!" }
  ];

  function draw3DMonument(ctx, W, H, id, t, col) {
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H * 0.56;
    const ry = t * 0.72, rx = 0.28 + Math.sin(t * 0.45) * 0.08;
    const proj = (x, y, z) => {
      const cyr = Math.cos(ry), syr = Math.sin(ry);
      const x1 = x * cyr - z * syr, z1 = x * syr + z * cyr;
      const cxr = Math.cos(rx), sxr = Math.sin(rx);
      const y2 = y * cxr - z1 * sxr, z2 = y * sxr + z1 * cxr;
      const s = 380 / (380 + z2);
      return { x: cx + x1 * s, y: cy + y2 * s, s, z: z2 };
    };
    const seg = (a, b, color = col, lw = 2.2) => {
      const pa = proj(a[0], a[1], a[2]), pb = proj(b[0], b[1], b[2]);
      ctx.strokeStyle = color; ctx.lineWidth = lw;
      ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y); ctx.stroke();
    };

    // Subtle floating pedestal ring glow
    ctx.strokeStyle = col + "44"; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      const p = proj(Math.cos(a) * 120, 72, Math.sin(a) * 120);
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    if (id === "pyramid") {
      const top = [0, -108, 0];
      const base = [[-86, 68, -86], [86, 68, -86], [86, 68, 86], [-86, 68, 86]];
      for (let i = 0; i < 4; i++) {
        seg(base[i], base[(i + 1) % 4], col, 3);
        seg(base[i], top, "#fde047", 2.8);
      }
      // horizontal tiers
      for (let k = 1; k <= 4; k++) {
        const f = k / 5, y = 68 - 176 * f, r = 86 * (1 - f);
        const sq = [[-r, y, -r], [r, y, -r], [r, y, r], [-r, y, r]];
        for (let i = 0; i < 4; i++) seg(sq[i], sq[(i + 1) % 4], col + "88", 1.3);
      }
    } else if (id === "eiffel") {
      const tiers = [{ y: 68, r: 78 }, { y: 12, r: 44 }, { y: -48, r: 22 }, { y: -120, r: 5 }, { y: -148, r: 0 }];
      for (let ti = 0; ti < tiers.length - 1; ti++) {
        const a = tiers[ti], b = tiers[ti + 1];
        const ca = [[-a.r, a.y, -a.r], [a.r, a.y, -a.r], [a.r, a.y, a.r], [-a.r, a.y, a.r]];
        const cb = [[-b.r, b.y, -b.r], [b.r, b.y, -b.r], [b.r, b.y, b.r], [-b.r, b.y, b.r]];
        for (let i = 0; i < 4; i++) {
          seg(ca[i], cb[i], "#38bdf8", 2.6);
          seg(ca[i], ca[(i + 1) % 4], col, 2);
          seg(ca[i], cb[(i + 1) % 4], col + "66", 1.1);
        }
      }
    } else if (id === "taj") {
      // Base platform
      const b1 = [[-96, 68, -96], [96, 68, -96], [96, 68, 96], [-96, 68, 96]];
      const b2 = [[-52, 68, -52], [52, 68, -52], [52, 68, 52], [-52, 68, 52]];
      const t2 = [[-52, -8, -52], [52, -8, -52], [52, -8, 52], [-52, -8, 52]];
      for (let i = 0; i < 4; i++) {
        seg(b1[i], b1[(i + 1) % 4], col, 2);
        seg(b2[i], b2[(i + 1) % 4], "#fff", 2);
        seg(t2[i], t2[(i + 1) % 4], "#fff", 2);
        seg(b2[i], t2[i], "#fde047", 2.4);
        // 4 minarets
        const mx = b1[i][0] * 0.88, mz = b1[i][2] * 0.88;
        seg([mx, 68, mz], [mx, -58, mz], col, 3.2);
        const cap = proj(mx, -66, mz);
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(cap.x, cap.y, 4 * cap.s, 0, Math.PI * 2); ctx.fill();
      }
      // Central glowing marble dome
      for (let lat = 0; lat <= 5; lat++) {
        const phi = (lat / 5) * (Math.PI / 2);
        const rr = Math.cos(phi) * 40, yy = -8 - Math.sin(phi) * 58;
        for (let s = 0; s < 12; s++) {
          const a1 = (s / 12) * Math.PI * 2, a2 = ((s + 1) / 12) * Math.PI * 2;
          seg([Math.cos(a1) * rr, yy, Math.sin(a1) * rr], [Math.cos(a2) * rr, yy, Math.sin(a2) * rr], "#fef08a", 1.8);
        }
      }
      seg([0, -66, 0], [0, -96, 0], "#fde047", 2.5);
    } else if (id === "colosseum") {
      for (let tier = 0; tier < 4; tier++) {
        const y = 68 - tier * 24;
        for (let s = 0; s < 20; s++) {
          const a1 = (s / 20) * Math.PI * 2, a2 = ((s + 1) / 20) * Math.PI * 2;
          const p1 = [Math.cos(a1) * 90, y, Math.sin(a1) * 64];
          const p2 = [Math.cos(a2) * 90, y, Math.sin(a2) * 64];
          seg(p1, p2, col, 2.2);
          if (tier < 3) seg(p1, [p1[0], y - 24, p1[2]], "#fde04788", 1.4);
        }
      }
    } else if (id === "burj") {
      const steps = [[68, 56], [28, 42], [-12, 30], [-52, 20], [-92, 12], [-124, 5], [-156, 0]];
      for (let k = 0; k < steps.length - 1; k++) {
        const [y1, r1] = steps[k], [y2, r2] = steps[k + 1];
        for (let b = 0; b < 3; b++) {
          const ang = (b / 3) * Math.PI * 2 + k * 0.22;
          const p1 = [Math.cos(ang) * r1, y1, Math.sin(ang) * r1];
          const p2 = [Math.cos(ang) * r2, y2, Math.sin(ang) * r2];
          seg(p1, p2, "#67e8f9", 3.2);
          seg([0, y1, 0], p1, col + "88", 1.6);
        }
      }
    } else if (id === "indiagate") {
      // India Gate triumphal arch + twin piers + stepped cornice
      const box = (x1, x2, y1, y2, z1, z2, c, lw = 2.4) => {
        const v = [[x1,y1,z1],[x2,y1,z1],[x2,y2,z1],[x1,y2,z1],[x1,y1,z2],[x2,y1,z2],[x2,y2,z2],[x1,y2,z2]];
        [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([a,b]) => seg(v[a], v[b], c, lw));
      };
      box(-74, -26, -24, 68, -22, 22, col, 2.3);
      box(26, 74, -24, 68, -22, 22, col, 2.3);
      box(-82, 82, -78, -24, -24, 24, "#fde047", 2.5);
      box(-90, 90, -96, -78, -28, 28, "#fb923c", 2.2);
      box(-46, 46, -112, -96, -18, 18, "#fff", 2);
      // Central arch curve
      for (let z of [-22, 22]) {
        for (let s = 0; s < 14; s++) {
          const a1 = (s / 14) * Math.PI, a2 = ((s + 1) / 14) * Math.PI;
          seg([Math.cos(a1) * 26, 12 - Math.sin(a1) * 34, z], [Math.cos(a2) * 26, 12 - Math.sin(a2) * 34, z], "#fde047", 2.2);
        }
      }
    } else if (id === "bigben") {
      // Elizabeth Tower (Big Ben) shaft + glowing clock faces + Gothic spire
      const box = (r, y1, y2, c, lw = 2.2) => {
        const b = [[-r,y2,-r],[r,y2,-r],[r,y2,r],[-r,y2,r]];
        const tp = [[-r,y1,-r],[r,y1,-r],[r,y1,r],[-r,y1,r]];
        for (let i = 0; i < 4; i++) { seg(b[i], b[(i+1)%4], c, lw); seg(tp[i], tp[(i+1)%4], c, lw); seg(b[i], tp[i], c, lw); }
      };
      box(28, -42, 68, col, 2.2);
      box(34, -84, -42, "#fde047", 2.6);
      const b34 = [[-34,-84,-34],[34,-84,-34],[34,-84,34],[-34,-84,34]];
      b34.forEach(p => seg(p, [0, -148, 0], "#a78bfa", 2.4));
      [[0,-63,35],[0,-63,-35],[35,-63,0],[-35,-63,0]].forEach(([fx,fy,fz]) => {
        const cp = proj(fx, fy, fz);
        ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(cp.x, cp.y, 12 * cp.s, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(cp.x, cp.y); ctx.lineTo(cp.x + Math.cos(t * 2) * 8 * cp.s, cp.y + Math.sin(t * 2) * 8 * cp.s); ctx.stroke();
      });
    } else if (id === "opera") {
      // Sydney Opera House interlocking curved sails on podium
      seg([-118, 62, -46], [118, 62, -46], "#e2e8f0", 2.6);
      seg([-118, 62, 46], [118, 62, 46], "#e2e8f0", 2.6);
      seg([-118, 62, -46], [-118, 62, 46], "#e2e8f0", 2.4);
      seg([118, 62, -46], [118, 62, 46], "#e2e8f0", 2.4);
      const sails = [[-76, 52, 88], [-34, 42, 72], [8, 60, 108], [52, 46, 82], [88, 30, 56]];
      sails.forEach(([sx, span, h], idx) => {
        for (let rib = -2; rib <= 2; rib++) {
          const z = rib * 13;
          let prev = null;
          for (let s = 0; s <= 10; s++) {
            const f = s / 10;
            const cur = [sx + (f - 0.5) * span, 62 - Math.sin(f * Math.PI * 0.85) * h * (1 - Math.abs(rib) * 0.14), z];
            if (prev) seg(prev, cur, idx % 2 === 0 ? "#e0f2fe" : "#38bdf8", 2.1);
            prev = cur;
          }
        }
      });
    } else if (id === "pisa") {
      // Leaning Tower of Pisa tilted cylindrical colonnade tiers
      const tilt = 0.16;
      for (let tier = 0; tier < 7; tier++) {
        const y = 68 - tier * 24;
        const ox = (68 - y) * tilt;
        const rad = tier === 6 ? 24 : 34;
        for (let s = 0; s < 14; s++) {
          const a1 = (s / 14) * Math.PI * 2, a2 = ((s + 1) / 14) * Math.PI * 2;
          const p1 = [ox + Math.cos(a1) * rad, y, Math.sin(a1) * rad];
          const p2 = [ox + Math.cos(a2) * rad, y, Math.sin(a2) * rad];
          seg(p1, p2, tier === 6 ? "#fde047" : col, 1.9);
          if (tier < 6) seg(p1, [ox + tilt * 24 + Math.cos(a1) * rad, y - 24, Math.sin(a1) * rad], "#fef9c388", 1.2);
        }
      }
    } else if (id === "christ") {
      // Christ the Redeemer on Corcovado pedestal with wide arms
      const ped = [[-26,68,-26],[26,68,-26],[26,68,26],[-26,68,26]];
      const top = [[-22,12,-22],[22,12,-22],[22,12,22],[-22,12,22]];
      for (let i = 0; i < 4; i++) { seg(ped[i], ped[(i+1)%4], "#94a3b8", 2.2); seg(top[i], top[(i+1)%4], "#94a3b8", 2.2); seg(ped[i], top[i], "#94a3b8", 2); }
      seg([0, 12, 0], [0, -86, 0], "#e2e8f0", 9);
      seg([-92, -62, 0], [92, -62, 0], col, 6.5);
      const hd = proj(0, -102, 0);
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(hd.x, hd.y, 11 * hd.s, 0, Math.PI * 2); ctx.fill();
    } else if (id === "greatwall") {
      // Stepped Great Wall watchtower + flanking mountain wall segments
      const b = [[-36,68,-30],[36,68,-30],[36,68,30],[-36,68,30]];
      const tp = [[-30,-22,-26],[30,-22,-26],[30,-22,26],[-30,-22,26]];
      for (let i = 0; i < 4; i++) { seg(b[i], b[(i+1)%4], col, 2.5); seg(tp[i], tp[(i+1)%4], "#fde047", 2.5); seg(b[i], tp[i], col, 2.4); }
      for (let c = -2; c <= 2; c += 2) {
        seg([c * 11, -22, 26], [c * 11, -36, 26], "#fde047", 3);
        seg([c * 11, -22, -26], [c * 11, -36, -26], "#fde047", 3);
      }
      // Flanking wall ridges
      seg([-34, 18, 0], [-116, 48, -28], col, 4);
      seg([34, 18, 0], [116, -6, 26], col, 4);
      seg([-34, 68, 0], [-116, 68, -28], "#fb7185", 2.2);
      seg([34, 68, 0], [116, 56, 26], "#fb7185", 2.2);
    } else if (id === "qutub") {
      // Fluted 5-story tapering minaret
      const levels = [[68,36],[28,29],[-12,23],[-52,17],[-92,12],[-134,8]];
      for (let l = 0; l < levels.length - 1; l++) {
        const [y1, r1] = levels[l], [y2, r2] = levels[l + 1];
        for (let s = 0; s < 12; s++) {
          const a = (s / 12) * Math.PI * 2;
          seg([Math.cos(a) * r1, y1, Math.sin(a) * r1], [Math.cos(a) * r2, y2, Math.sin(a) * r2], l % 2 === 0 ? col : "#fde047", 2);
          const a2 = ((s + 1) / 12) * Math.PI * 2;
          seg([Math.cos(a) * r2, y2, Math.sin(a) * r2], [Math.cos(a2) * r2, y2, Math.sin(a2) * r2], "#fde047", 1.8);
        }
      }
      seg([0, -134, 0], [0, -156, 0], "#fff", 2.5);
    } else if (id === "hawamahal") {
      // 5-tier curved honeycomb pink sandstone facade
      for (let tier = 0; tier < 5; tier++) {
        const y = 68 - tier * 30, w = 86 - tier * 12;
        for (let bx = -w; bx <= w; bx += 22) {
          const zCurve = Math.cos((bx / Math.max(20, w)) * (Math.PI / 2)) * 20;
          seg([bx, y, zCurve], [bx, y - 28, zCurve], col, 2.2);
          if (bx + 22 <= w) {
            const z2 = Math.cos(((bx + 22) / Math.max(20, w)) * (Math.PI / 2)) * 20;
            seg([bx, y - 28, zCurve], [bx + 22, y - 28, z2], "#fde047", 2);
            seg([bx, y, zCurve], [bx + 22, y, z2], col, 1.5);
          }
        }
      }
      seg([-24, -82, 16], [0, -112, 10], "#fde047", 2.4);
      seg([24, -82, 16], [0, -112, 10], "#fde047", 2.4);
    } else if (id === "unity") {
      // Statue of Unity on stepped lotus base
      for (let b = 0; b < 3; b++) {
        const y = 68 - b * 14, r = 54 - b * 12;
        const sq = [[-r,y,-r],[r,y,-r],[r,y,r],[-r,y,r]];
        for (let i = 0; i < 4; i++) seg(sq[i], sq[(i+1)%4], "#f59e0b", 2.4);
      }
      seg([-18, 26, 0], [-14, -108, 0], col, 6);
      seg([18, 26, 0], [14, -108, 0], col, 6);
      seg([-20, -40, 0], [20, -40, 0], "#fde047", 4);
      seg([-22, -102, 0], [22, -102, 0], "#fde047", 4);
      const hd = proj(0, -122, 0);
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(hd.x, hd.y, 13 * hd.s, 0, Math.PI * 2); ctx.fill();
    } else if (id === "gateway") {
      // Gateway of India arch + 4 corner turrets
      const corners = [[-70,-22],[-70,22],[70,-22],[70,22]];
      corners.forEach(([x,z]) => {
        seg([x,68,z],[x,-64,z], col, 3.2);
        seg([x,-64,z],[x,-84,z], "#fde047", 2.2);
      });
      for (let z of [-22, 22]) {
        seg([-70,-42,z],[70,-42,z], col, 2.8);
        seg([-70,-64,z],[70,-64,z], "#fde047", 2.6);
        for (let s = 0; s < 14; s++) {
          const a1 = (s / 14) * Math.PI, a2 = ((s + 1) / 14) * Math.PI;
          seg([Math.cos(a1) * 32, 16 - Math.sin(a1) * 44, z], [Math.cos(a2) * 32, 16 - Math.sin(a2) * 44, z], "#fde047", 2.4);
        }
      }
      seg([-70, 68, -22], [70, 68, -22], col, 2);
      seg([-70, 68, 22], [70, 68, 22], col, 2);
    } else if (id === "sanchi") {
      // Great Stupa hemisphere + harmika + chattra + front torana gate
      for (let lat = 0; lat <= 6; lat++) {
        const phi = (lat / 6) * (Math.PI / 2);
        const rr = Math.cos(phi) * 76, yy = 52 - Math.sin(phi) * 72;
        for (let s = 0; s < 16; s++) {
          const a1 = (s / 16) * Math.PI * 2, a2 = ((s + 1) / 16) * Math.PI * 2;
          seg([Math.cos(a1) * rr, yy, Math.sin(a1) * rr], [Math.cos(a2) * rr, yy, Math.sin(a2) * rr], lat === 0 ? "#f59e0b" : col, 1.8);
        }
      }
      // Top harmika & umbrella
      seg([-16,-20,-16],[16,-20,-16],"#fff",2); seg([16,-20,-16],[16,-20,16],"#fff",2);
      seg([0,-20,0],[0,-56,0],"#fde047",3);
      // Front Torana gate
      seg([-24,68,94],[-24,-10,94],"#fb923c",3); seg([24,68,94],[24,-10,94],"#fb923c",3);
      seg([-42,-2,94],[42,-2,94],"#fde047",2.6); seg([-38,14,94],[38,14,94],"#fde047",2.6);
    } else if (id === "goldengate") {
      // Deck + twin suspension towers + catenary cables
      seg([-135, 18, 0], [135, 18, 0], "#f8fafc", 4.5);
      [-58, 58].forEach(tx => {
        seg([tx, 68, -14], [tx, -88, -14], col, 3.8);
        seg([tx, 68, 14], [tx, -88, 14], col, 3.8);
        [-58, -22, 18].forEach(hy => seg([tx, hy, -14], [tx, hy, 14], "#fde047", 2.2));
      });
      // Main parabolic suspension cable
      let prev = null;
      for (let x = -132; x <= 132; x += 12) {
        const y = Math.abs(x) <= 58 ? -88 + (1 - Math.pow(x / 58, 2)) * 90 : -88 + ((Math.abs(x) - 58) / 74) * 106;
        const cur = [x, y, 0];
        if (prev) seg(prev, cur, "#fb923c", 2.8);
        seg([x, y, 0], [x, 18, 0], "#fecaca88", 1.1);
        prev = cur;
      }
    } else if (id === "stonehenge") {
      // Outer ring of standing megaliths + lintel stones
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const x = Math.cos(a) * 86, z = Math.sin(a) * 86;
        const a2 = ((i + 0.55) / 10) * Math.PI * 2;
        const x2 = Math.cos(a2) * 86, z2 = Math.sin(a2) * 86;
        seg([x, 66, z], [x, -12, z], col, 6);
        if (i % 2 === 0) {
          seg([x2, 66, z2], [x2, -12, z2], col, 6);
          seg([x, -14, z], [x2, -14, z2], "#fde047", 5.5);
        }
      }
    } else if (id === "petra") {
      // Carved rock treasury facade: columns, pediment & urn dome
      seg([-78,68,0],[78,68,0], col, 3);
      for (let cxp = -62; cxp <= 62; cxp += 31) seg([cxp,68,0],[cxp,-12,0], "#fde047", 3.4);
      seg([-80,-12,0],[80,-12,0], col, 3);
      seg([-76,-12,0],[0,-56,0], "#fde047", 3); seg([76,-12,0],[0,-56,0], "#fde047", 3);
      seg([-52,-56,0],[-52,-112,0], col, 2.5); seg([52,-56,0],[52,-112,0], col, 2.5);
      seg([-22,-56,0],[-22,-118,0], "#fde047", 2.5); seg([22,-56,0],[22,-118,0], "#fde047", 2.5);
      const urn = proj(0, -130, 0);
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(urn.x, urn.y, 12 * urn.s, 0, Math.PI * 2); ctx.fill();
    } else {
      // Statue of Liberty pedestal + figure + glowing torch
      const ped = [[-38, 68, -38], [38, 68, -38], [38, 68, 38], [-38, 68, 38]];
      const top = [[-26, 2, -26], [26, 2, -26], [26, 2, 26], [-26, 2, 26]];
      for (let i = 0; i < 4; i++) {
        seg(ped[i], ped[(i + 1) % 4], col, 2.4);
        seg(top[i], top[(i + 1) % 4], col, 2.4);
        seg(ped[i], top[i], col, 2.2);
      }
      seg([0, 2, 0], [0, -76, 0], "#34d399", 8);
      seg([0, -52, 0], [28, -110, 0], "#34d399", 4);
      const torch = proj(28, -120, 0);
      ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.arc(torch.x, torch.y, 10 + Math.sin(t * 7) * 3, 0, Math.PI * 2); ctx.fill();
    }
  }

  /* ---------------- 1. LAB #14: INTERACTIVE 3D WORLD MONUMENTS ---------------- */
  if (window.AtlasLabs) {
    if (!window.AtlasLabs.LAB_CATALOG.some(l => l.id === "monuments")) {
      window.AtlasLabs.LAB_CATALOG.push({
        id: "monuments",
        icon: "🏛️",
        name: "3D World Monuments",
        tag: "Architecture",
        color: "#f472b6",
        desc: "Spin real-time 3D models of 20 world wonders: Taj Mahal, Qutub Minar, Hawa Mahal, Statue of Unity, Golden Gate, Petra & more!"
      });
    }

    function renderMonumentsLab(container, opts) {
      let cur = MONUMENTS[0];
      let rafId = null;

      container.innerHTML = `
        <div class="view-header">
          <div>
            <button class="btn btn-sm btn-ghost mb-1" id="labBackBtn">&larr; All Labs</button>
            <h1 class="view-title">🏛️ Floating 3D World Monuments (${MONUMENTS.length} Wonders)</h1>
            <p class="view-sub">Explore ${MONUMENTS.length} iconic world wonders rendered live in spinning 3D perspective — with history &amp; engineering facts!</p>
          </div>
        </div>
        <div class="lab-grid-layout">
          <div class="card" style="padding:12px">
            <div class="lab-canvas-wrap" style="background:radial-gradient(circle at center,#172554,#050914)">
              <canvas id="monCanvas" width="840" height="460"></canvas>
            </div>
            <div class="quiz-explain mt-2" id="monFact"><strong>${cur.name} (${cur.country}, ${cur.year})</strong> — ${cur.fact}</div>
          </div>
          <div class="card lab-controls">
            <h3>Select Monument</h3>
            <div style="display:flex; flex-direction:column; gap:6px; max-height:430px; overflow-y:auto; padding-right:4px" id="monList">
              ${MONUMENTS.map((m, i) => `<button class="lesson-list-item ${i === 0 ? "active" : ""}" data-mon="${m.id}"><span>🏛️</span><span style="flex:1">${m.name}<div class="muted" style="font-size:11px">${m.country}</div></span></button>`).join("")}
            </div>
          </div>
        </div>
      `;
      const canvas = container.querySelector("#monCanvas");
      const ctx = canvas.getContext("2d");

      container.querySelectorAll("[data-mon]").forEach(btn => btn.addEventListener("click", () => {
        container.querySelectorAll("[data-mon]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        cur = MONUMENTS.find(m => m.id === btn.dataset.mon) || MONUMENTS[0];
        container.querySelector("#monFact").innerHTML = `<strong>${cur.name} (${cur.country}, ${cur.year})</strong> — ${cur.fact}`;
      }));
      container.querySelector("#labBackBtn")?.addEventListener("click", () => { window.AtlasLabs.stopActive(); opts.onBack(); });

      const loop = (now) => {
        draw3DMonument(ctx, canvas.width, canvas.height, cur.id, now * 0.001, cur.color);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
      return () => { if (rafId) cancelAnimationFrame(rafId); };
    }

    const prevMount = window.AtlasLabs.mount;
    const prevStop = window.AtlasLabs.stopActive;
    let monClean = null;
    window.AtlasLabs.stopActive = function () {
      if (typeof monClean === "function") { try { monClean(); } catch (_) {} monClean = null; }
      prevStop();
    };
    window.AtlasLabs.mount = function (labId, container, opts) {
      if (labId === "monuments") {
        window.AtlasLabs.stopActive();
        if (opts?.onXP) opts.onXP(10, "lab:monuments", true);
        monClean = renderMonumentsLab(container, opts);
        return;
      }
      return prevMount(labId, container, opts);
    };
  }

  /* ---------------- 2. FLOATING 3D MONUMENT BADGE (BOTTOM-LEFT!) ---------------- */
  function mountFloatingMonument() {
    if (document.getElementById("floatMonWidget")) return;
    const w = document.createElement("div");
    w.id = "floatMonWidget";
    w.className = "float-mon-widget";
    w.title = `Floating 3D Monument — Click to explore all ${MONUMENTS.length} wonders!`;
    w.innerHTML = `<canvas id="fmMiniCanvas" width="110" height="90"></canvas><div class="fm-label" id="fmMiniLabel">Taj Mahal</div>`;
    document.body.appendChild(w);

    const canvas = w.querySelector("#fmMiniCanvas");
    const ctx = canvas.getContext("2d");
    const label = w.querySelector("#fmMiniLabel");
    let mIdx = 0;

    setInterval(() => {
      mIdx = (mIdx + 1) % MONUMENTS.length;
      label.textContent = MONUMENTS[mIdx].name;
    }, 6500);

    const anim = (now) => {
      const m = MONUMENTS[mIdx];
      draw3DMonument(ctx, 110, 90, m.id, now * 0.0011, m.color);
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);

    w.addEventListener("click", () => {
      window.dispatchEvent(new CustomEvent("atlas-navigate", { detail: { view: "labs", labId: "monuments" } }));
    });
  }

  /* ---------------- 3. TALKING & FLOATING AI ROBOT ("KAI-9") ---------------- */
  function mountTalkingRobot() {
    if (document.getElementById("floatingRobot")) return;
    const robot = document.createElement("div");
    robot.id = "floatingRobot";
    robot.className = "floating-robot hidden";
    robot.innerHTML = `
      <svg viewBox="0 0 120 140" width="108" height="126" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rbBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#6366f1"/>
          </linearGradient>
        </defs>
        <!-- Antenna -->
        <line x1="60" y1="22" x2="60" y2="8" stroke="#94a3b8" stroke-width="3"/>
        <circle cx="60" cy="6" r="5" fill="#fde047" class="rb-ant"/>
        <!-- Hover thruster glow -->
        <ellipse cx="60" cy="128" rx="22" ry="6" fill="rgba(56,189,248,0.45)" class="rb-thruster"/>
        <!-- Body -->
        <rect x="34" y="66" width="52" height="44" rx="14" fill="url(#rbBody)" stroke="#e0f2fe" stroke-width="2"/>
        <circle cx="60" cy="88" r="9" fill="#0f172a" stroke="#67e8f9" stroke-width="2"/>
        <circle cx="60" cy="88" r="4" fill="#22d3ee"/>
        <!-- Arms -->
        <rect x="18" y="72" width="12" height="28" rx="6" fill="#6366f1" stroke="#e0f2fe" stroke-width="1.5" class="rb-arm-l"/>
        <rect x="90" y="72" width="12" height="28" rx="6" fill="#6366f1" stroke="#e0f2fe" stroke-width="1.5" class="rb-arm-r"/>
        <!-- Head -->
        <rect x="26" y="22" width="68" height="42" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
        <!-- Eyes -->
        <circle cx="46" cy="40" r="6" fill="#22d3ee" class="rb-eye"/>
        <circle cx="74" cy="40" r="6" fill="#22d3ee" class="rb-eye"/>
        <!-- Animated talking mouth bars -->
        <g class="rb-mouth">
          <rect x="46" y="51" width="5" height="6" rx="2" fill="#fde047"/>
          <rect x="54" y="49" width="5" height="10" rx="2" fill="#67e8f9"/>
          <rect x="62" y="50" width="5" height="8" rx="2" fill="#fde047"/>
          <rect x="70" y="51" width="4" height="6" rx="2" fill="#67e8f9"/>
        </g>
      </svg>
      <div class="rb-tag">KAI-9 • AI Robot</div>
    `;
    document.body.appendChild(robot);

    // Sync robot visibility & talking animation with Ask Kaaji chat panel!
    const observer = new MutationObserver(() => {
      const panel = document.getElementById("kaajiDockPanel");
      if (!panel) return;
      const open = !panel.classList.contains("hidden");
      robot.classList.toggle("hidden", !open);
    });
    setTimeout(() => {
      const panel = document.getElementById("kaajiDockPanel");
      if (panel) {
        observer.observe(panel, { attributes: true, attributeFilter: ["class"] });
        // Also hook AI chat button click to animate robot greeting!
        const dockBtn = document.getElementById("kaajiDockBtn");
        if (dockBtn) {
          dockBtn.addEventListener("click", () => {
            const nowOpen = !panel.classList.contains("hidden");
            robot.classList.toggle("hidden", !nowOpen);
            if (nowOpen) {
              robot.classList.add("talking");
              try {
                if (window.AtlasVoice && !window.speechSynthesis?.speaking) {
                  window.AtlasVoice.speakText("Hello! I am Kai Nine, your floating AI robot assistant. Ask me anything!", {
                    lang: "en-IN",
                    rate: 0.98,
                    onEnd: () => robot.classList.remove("talking")
                  });
                } else if (window.speechSynthesis && !window.speechSynthesis.speaking) {
                  const u = new SpeechSynthesisUtterance("Hello! I am Kai Nine, your floating AI robot assistant. Ask me anything!");
                  u.rate = 0.96; u.pitch = 1.0;
                  u.onend = () => robot.classList.remove("talking");
                  u.onerror = () => robot.classList.remove("talking");
                  window.speechSynthesis.speak(u);
                }
              } catch (_) {}
              setTimeout(() => robot.classList.remove("talking"), 4500);
            } else {
              robot.classList.remove("talking");
            }
          });
        }
        // Pulse talking animation whenever speechSynthesis speaks
        setInterval(() => {
          const speaking = Boolean(window.speechSynthesis && window.speechSynthesis.speaking);
          robot.classList.toggle("talking", speaking);
        }, 220);
      }
    }, 350);
  }

  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      mountFloatingMonument();
      mountTalkingRobot();
    }, 400);
  });
})();
