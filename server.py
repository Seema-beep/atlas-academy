"""Atlas Academy — Local Zero-Dependency Desktop App Server.

Serves the Atlas Academy web UI on localhost, persists user progress/notes/cards
to data/progress.json, and opens a standalone desktop app window via Edge or Chrome.
"""

from __future__ import annotations

import argparse
import functools
import http.server
import json
import mimetypes
import os
import shutil
import socket
import subprocess
import sys
import threading
import time
import webbrowser
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
WEB_DIR = BASE_DIR / "web"
DATA_DIR = BASE_DIR / "data"
STATE_FILE = DATA_DIR / "progress.json"
MAX_BODY_BYTES = 5 * 1024 * 1024  # 5 MB safety limit

mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("application/json", ".json")


def find_free_port(preferred: int = 4567) -> int:
    for port in (preferred, *range(preferred + 1, preferred + 40), 0):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("127.0.0.1", port))
                return s.getsockname()[1]
            except OSError:
                continue
    return 0


def read_state() -> dict:
    if not STATE_FILE.exists():
        return {}
    try:
        data = json.loads(STATE_FILE.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except (OSError, json.JSONDecodeError):
        return {}


def write_state(payload: dict) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    tmp = STATE_FILE.with_suffix(".tmp")
    tmp.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp, STATE_FILE)


class AtlasHandler(http.server.SimpleHTTPRequestHandler):
    """Serves static web files and exposes /api/health & /api/state."""

    def log_message(self, format: str, *args) -> None:  # noqa: A002
        # Keep console clean except for server errors
        if args and str(args[1]).startswith(("4", "5")):
            super().log_message(format, *args)

    def end_headers(self) -> None:
        # Ensure browsers always load the latest local HTML/JS/CSS without stale cache
        if not self.path.startswith("/assets/"):
            self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        super().end_headers()

    def _send_json(self, status: int, body: dict) -> None:
        raw = json.dumps(body, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self) -> None:  # noqa: N802
        clean_path = self.path.split("?", 1)[0]
        if clean_path == "/api/health":
            self._send_json(200, {"ok": True, "app": "Atlas Academy"})
            return
        if clean_path == "/api/state":
            self._send_json(200, {"ok": True, "state": read_state()})
            return
        if clean_path == "/":
            self.path = "/index.html"
        super().do_GET()

    def do_POST(self) -> None:  # noqa: N802
        clean_path = self.path.split("?", 1)[0]
        if clean_path != "/api/state":
            self._send_json(404, {"ok": False, "error": "Not found"})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"ok": False, "error": "Invalid Content-Length"})
            return
        if length <= 0 or length > MAX_BODY_BYTES:
            self._send_json(400, {"ok": False, "error": "Invalid payload size"})
            return
        try:
            raw = self.rfile.read(length)
            payload = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._send_json(400, {"ok": False, "error": "Invalid JSON"})
            return
        if not isinstance(payload, dict):
            self._send_json(400, {"ok": False, "error": "State must be an object"})
            return
        try:
            write_state(payload)
        except OSError as exc:
            self._send_json(500, {"ok": False, "error": str(exc)})
            return
        self._send_json(200, {"ok": True})


def find_app_browser() -> str | None:
    candidates = [
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        shutil.which("msedge"),
        shutil.which("google-chrome"),
        shutil.which("chromium"),
    ]
    for path in candidates:
        if path and Path(path).exists():
            return str(path)
    return None


def launch_window(url: str) -> None:
    time.sleep(0.35)
    browser = find_app_browser()
    if browser:
        try:
            subprocess.Popen(
                [
                    browser,
                    f"--app={url}",
                    "--window-size=1400,880",
                    "--disable-features=msEdgeSidebarV2",
                ],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
            return
        except OSError:
            pass
    webbrowser.open(url)


def main() -> int:
    parser = argparse.ArgumentParser(description="Run Atlas Academy Desktop App")
    parser.add_argument("--port", type=int, default=4567, help="Preferred localhost port")
    parser.add_argument("--no-open", action="store_true", help="Do not launch browser window")
    args = parser.parse_args()

    if not WEB_DIR.exists():
        print(f"Error: web directory missing at {WEB_DIR}", file=sys.stderr)
        return 1

    port = find_free_port(args.port)
    handler = functools.partial(AtlasHandler, directory=str(WEB_DIR))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
    url = f"http://127.0.0.1:{port}"

    print("=" * 56)
    print("  ATLAS ACADEMY  —  Offline Educational Desktop App")
    print(f"  Running at : {url}")
    print(f"  Data saved : {STATE_FILE}")
    print("  Press Ctrl+C to stop the app server.")
    print("=" * 56)

    if not args.no_open:
        threading.Thread(target=launch_window, args=(url,), daemon=True).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Atlas Academy...")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
