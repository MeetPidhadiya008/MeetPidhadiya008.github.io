"""Read-only local portfolio server (static hosting + contact message storage)."""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

BASE_DIR = Path(__file__).resolve().parent
DATA_JS_PATH = BASE_DIR / "data" / "portfolio-data.js"
MESSAGES_PATH = BASE_DIR / "data" / "messages.json"
MAX_BODY_BYTES = 256 * 1024


def load_portfolio_from_js(path: Path = DATA_JS_PATH) -> dict[str, Any]:
    """Extract the JSON object stored inside data/portfolio-data.js."""
    raw = path.read_text(encoding="utf-8")
    marker = "const PORTFOLIO_DATA ="
    start_idx = raw.find(marker)
    if start_idx == -1:
        raise ValueError("PORTFOLIO_DATA marker not found in portfolio-data.js")
    brace_start = raw.find("{", start_idx)
    end_marker = "\nif (typeof window"
    end_idx = raw.find(end_marker, brace_start)
    if brace_start == -1:
        raise ValueError("Opening brace not found in portfolio-data.js")
    snippet = raw[brace_start:end_idx] if end_idx != -1 else raw[brace_start:]
    snippet = snippet.strip().rstrip(";").strip()
    return json.loads(snippet)


BLOCKED_PATHS = {
    "/data/messages.json",
    "/server.py",
    "/start-portfolio.bat",
    "/update-resume.bat",
    "/.gitignore",
    "/.nojekyll",
    "/vercel.json",
}


class PortfolioRequestHandler(SimpleHTTPRequestHandler):
    """Serve static portfolio assets and read-only JSON APIs + contact endpoint."""

    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self) -> None:
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        super().end_headers()

    def list_directory(self, path: Any) -> None:
        self._send_json(HTTPStatus.FORBIDDEN, {"error": "Directory listing disabled"})
        return None

    def _send_json(self, status: HTTPStatus, payload: dict[str, Any]) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self) -> dict[str, Any]:
        length_header = self.headers.get("Content-Length", "0")
        try:
            length = int(length_header)
        except ValueError as exc:
            raise ValueError("Invalid Content-Length header") from exc
        if length <= 0:
            raise ValueError("Empty request body")
        if length > MAX_BODY_BYTES:
            raise OverflowError("Request body exceeds 256 KB limit")
        raw = self.rfile.read(length)
        data = json.loads(raw.decode("utf-8"))
        if not isinstance(data, dict):
            raise ValueError("JSON payload must be an object")
        return data

    def do_GET(self) -> None:
        path = urlparse(self.path).path
        normalized = path.lower().rstrip("/") or "/"
        if (
            normalized in BLOCKED_PATHS
            or normalized.startswith("/.git")
            or normalized.startswith("/__pycache__")
            or normalized.startswith("/scripts")
        ):
            self._send_json(HTTPStatus.FORBIDDEN, {"error": "Access denied"})
            return
        if path == "/api/health":
            self._send_json(HTTPStatus.OK, {"ok": True, "mode": "read-only-portfolio"})
            return
        if path == "/api/portfolio":
            try:
                data = load_portfolio_from_js()
                self._send_json(HTTPStatus.OK, data)
            except Exception as exc:
                self._send_json(HTTPStatus.INTERNAL_SERVER_ERROR, {"error": str(exc)})
            return
        super().do_GET()

    def do_POST(self) -> None:
        path = urlparse(self.path).path
        if path != "/api/contact":
            self._send_json(HTTPStatus.FORBIDDEN, {"error": "Portfolio is read-only"})
            return

        try:
            payload = self._read_json_body()
        except OverflowError as exc:
            self._send_json(HTTPStatus.REQUEST_ENTITY_TOO_LARGE, {"error": str(exc)})
            return
        except Exception as exc:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": str(exc)})
            return

        name = str(payload.get("name", "")).strip()
        email = str(payload.get("email", "")).strip()
        message = str(payload.get("message", "")).strip()
        if not name or not email or not message:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "name, email, and message are required"})
            return

        existing: list[dict[str, Any]] = []
        if MESSAGES_PATH.exists():
            try:
                loaded = json.loads(MESSAGES_PATH.read_text(encoding="utf-8"))
                if isinstance(loaded, list):
                    existing = loaded
            except Exception:
                existing = []

        existing.append(
            {
                "name": name,
                "email": email,
                "message": message,
                "receivedAt": datetime.now(timezone.utc).isoformat(),
            }
        )
        MESSAGES_PATH.write_text(json.dumps(existing, indent=2, ensure_ascii=False), encoding="utf-8")
        self._send_json(HTTPStatus.OK, {"ok": True, "count": len(existing)})


def run_server(host: str = "127.0.0.1", port: int = 8000) -> None:
    """Start the local HTTP server until interrupted."""
    server = ThreadingHTTPServer((host, port), PortfolioRequestHandler)
    print(f"Portfolio server running at http://{host}:{port}")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down portfolio server...")
    finally:
        server.server_close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Run Meet Pidhadiya's read-only Portfolio server")
    parser.add_argument("--host", default="127.0.0.1", help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8000, help="Bind port (default: 8000)")
    cli_args = parser.parse_args()
    run_server(host=cli_args.host, port=cli_args.port)
