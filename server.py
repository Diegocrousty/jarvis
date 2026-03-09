#!/usr/bin/env python3
"""
J.A.R.V.I.S Local Server — Remote Code Control
Runs on your computer, accessible from your phone on the same Wi-Fi network.

Usage:
    python3 server.py
    Then open http://<your-ip>:5000 on your phone
"""

import http.server
import json
import os
import subprocess
import socket
import urllib.parse
import mimetypes
from pathlib import Path

PORT = 5000
BASE_DIR = Path.home()

class JarvisHandler(http.server.BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        print(f"[JARVIS] {args[0]}")

    def _cors(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')

    def _json_response(self, data, status=200):
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self._cors()
        self.end_headers()
        self.wfile.write(json.dumps(data, ensure_ascii=False).encode())

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        query = urllib.parse.parse_qs(parsed.query)

        if path == '/' or path == '/jarvis.html':
            self._serve_file('jarvis.html')
        elif path == '/api/files':
            self._list_files(query)
        elif path == '/api/file':
            self._read_file(query)
        elif path == '/api/info':
            self._system_info()
        else:
            self._serve_file(path.lstrip('/'))

    def do_POST(self):
        length = int(self.headers.get('Content-Length', 0))
        body = json.loads(self.rfile.read(length)) if length else {}

        if self.path == '/api/exec':
            self._exec_command(body)
        elif self.path == '/api/file/save':
            self._save_file(body)
        elif self.path == '/api/file/create':
            self._create_item(body)
        elif self.path == '/api/file/delete':
            self._delete_item(body)
        else:
            self._json_response({'error': 'Not found'}, 404)

    def _serve_file(self, filename):
        filepath = Path(__file__).parent / filename
        if not filepath.exists():
            self.send_response(404)
            self.end_headers()
            return
        mime = mimetypes.guess_type(str(filepath))[0] or 'application/octet-stream'
        self.send_response(200)
        self.send_header('Content-Type', mime)
        self._cors()
        self.end_headers()
        self.wfile.write(filepath.read_bytes())

    def _exec_command(self, body):
        cmd = body.get('command', '')
        cwd = body.get('cwd', str(BASE_DIR))
        if not cmd:
            self._json_response({'error': 'No command'}, 400)
            return
        try:
            result = subprocess.run(
                cmd, shell=True, capture_output=True, text=True,
                timeout=30, cwd=cwd
            )
            self._json_response({
                'stdout': result.stdout,
                'stderr': result.stderr,
                'returncode': result.returncode
            })
        except subprocess.TimeoutExpired:
            self._json_response({'error': 'Timeout (30s)', 'stdout': '', 'stderr': 'Command timed out after 30 seconds', 'returncode': -1})
        except Exception as e:
            self._json_response({'error': str(e), 'stdout': '', 'stderr': str(e), 'returncode': -1})

    def _list_files(self, query):
        dir_path = query.get('path', [str(BASE_DIR)])[0]
        try:
            p = Path(dir_path)
            items = []
            for item in sorted(p.iterdir(), key=lambda x: (not x.is_dir(), x.name.lower())):
                try:
                    stat = item.stat()
                    items.append({
                        'name': item.name,
                        'path': str(item),
                        'is_dir': item.is_dir(),
                        'size': stat.st_size if not item.is_dir() else None,
                        'modified': stat.st_mtime
                    })
                except PermissionError:
                    continue
            self._json_response({'path': str(p), 'parent': str(p.parent), 'items': items})
        except Exception as e:
            self._json_response({'error': str(e)}, 400)

    def _read_file(self, query):
        file_path = query.get('path', [''])[0]
        try:
            content = Path(file_path).read_text(errors='replace')
            self._json_response({'path': file_path, 'content': content})
        except Exception as e:
            self._json_response({'error': str(e)}, 400)

    def _save_file(self, body):
        file_path = body.get('path', '')
        content = body.get('content', '')
        try:
            Path(file_path).write_text(content)
            self._json_response({'ok': True})
        except Exception as e:
            self._json_response({'error': str(e)}, 400)

    def _create_item(self, body):
        path = body.get('path', '')
        is_dir = body.get('is_dir', False)
        try:
            p = Path(path)
            if is_dir:
                p.mkdir(parents=True, exist_ok=True)
            else:
                p.parent.mkdir(parents=True, exist_ok=True)
                p.touch()
            self._json_response({'ok': True})
        except Exception as e:
            self._json_response({'error': str(e)}, 400)

    def _delete_item(self, body):
        path = body.get('path', '')
        try:
            p = Path(path)
            if p.is_dir():
                import shutil
                shutil.rmtree(p)
            else:
                p.unlink()
            self._json_response({'ok': True})
        except Exception as e:
            self._json_response({'error': str(e)}, 400)

    def _system_info(self):
        import platform
        self._json_response({
            'hostname': socket.gethostname(),
            'platform': platform.system(),
            'user': os.getenv('USER', os.getenv('USERNAME', 'unknown')),
            'home': str(Path.home()),
            'cwd': os.getcwd()
        })


def get_local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(('8.8.8.8', 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return '127.0.0.1'


if __name__ == '__main__':
    ip = get_local_ip()
    server = http.server.HTTPServer(('0.0.0.0', PORT), JarvisHandler)
    print(f"""
╔══════════════════════════════════════════════╗
║       J.A.R.V.I.S — SERVER ONLINE           ║
╠══════════════════════════════════════════════╣
║                                              ║
║  Local:   http://localhost:{PORT}              ║
║  Network: http://{ip}:{PORT}  ║
║                                              ║
║  Ouvre ce lien sur ton téléphone (même WiFi) ║
║                                              ║
╚══════════════════════════════════════════════╝
""")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n[JARVIS] Server stopped.")
        server.server_close()
