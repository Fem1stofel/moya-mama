#!/usr/bin/env python3
"""
HTTP server with Range Request (HTTP 206) support for MP3 audio streaming.
"""
import os
import socket
import mimetypes
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import unquote

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
os.chdir(BASE_DIR)

PORT = int(os.environ.get("PORT", 8001))

mimetypes.init()
mimetypes.add_type("audio/mpeg", ".mp3")
mimetypes.add_type("text/javascript", ".js")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("image/jpeg", ".jpg")
mimetypes.add_type("image/jpeg", ".jpeg")
mimetypes.add_type("image/png", ".png")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("application/json", ".json")


class RangeHTTPRequestHandler(BaseHTTPRequestHandler):
    server_version = "MamaLyricPlayerServer/1.0"

    def do_HEAD(self):
        self.handle_req(send_body=False)

    def do_GET(self):
        self.handle_req(send_body=True)

    def handle_req(self, send_body=True):
        raw_path = self.path.split("?", 1)[0].split("#", 1)[0]
        cleaned_path = unquote(raw_path)

        if cleaned_path in ("", "/"):
            cleaned_path = "/index.html"

        rel_path = cleaned_path.lstrip("/\\")
        file_path = os.path.abspath(os.path.join(BASE_DIR, rel_path))

        if not file_path.startswith(BASE_DIR) or not os.path.exists(file_path) or os.path.isdir(file_path):
            self.send_error(404, "File Not Found")
            return

        file_size = os.path.getsize(file_path)
        content_type, _ = mimetypes.guess_type(file_path)
        if not content_type:
            content_type = "application/octet-stream"

        range_header = self.headers.get("Range")

        if range_header and range_header.startswith("bytes="):
            try:
                ranges = range_header.replace("bytes=", "").split("-")
                start = int(ranges[0]) if ranges[0] else 0
                end = int(ranges[1]) if len(ranges) > 1 and ranges[1] else file_size - 1
                if start >= file_size:
                    self.send_error(416, "Requested Range Not Satisfiable")
                    return
                end = min(end, file_size - 1)
                length = end - start + 1

                self.send_response(206)
                self.send_header("Content-Type", content_type)
                self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
                self.send_header("Content-Length", str(length))
                self.send_header("Accept-Ranges", "bytes")
                self.send_header("Access-Control-Allow-Origin", "*")
                self.end_headers()

                if send_body:
                    with open(file_path, "rb") as f:
                        f.seek(start)
                        remaining = length
                        while remaining > 0:
                            chunk = f.read(min(remaining, 64 * 1024))
                            if not chunk:
                                break
                            self.wfile.write(chunk)
                            remaining -= len(chunk)
                return
            except Exception:
                pass

        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(file_size))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()

        if send_body:
            with open(file_path, "rb") as f:
                while True:
                    chunk = f.read(64 * 1024)
                    if not chunk:
                        break
                    self.wfile.write(chunk)


def get_local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


def run():
    server_address = ("0.0.0.0", PORT)
    httpd = HTTPServer(server_address, RangeHTTPRequestHandler)
    local_ip = get_local_ip()
    print("=" * 55)
    print("  Сервер «Эндшпиль — Моя Мама» успешно запущен!")
    print(f"  • На этом компьютере: http://localhost:{PORT}")
    print(f"  • В домашней сети:    http://{local_ip}:{PORT}")
    print("=" * 55)
    print("Для остановки нажмите Ctrl + C")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nСервер остановлен.")


if __name__ == "__main__":
    run()
