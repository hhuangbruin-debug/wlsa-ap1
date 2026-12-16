#!/usr/bin/env python3
"""Open the local practice site in the default browser on this Mac."""

import argparse
import errno
import http.client
import json
import threading
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

DIST = Path(__file__).resolve().parent / "dist"
HOST = "127.0.0.1"


class LocalFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def is_current(port, release):
    conn = http.client.HTTPConnection(HOST, port, timeout=2)
    try:
        conn.request("GET", "/release.json")
        response = conn.getresponse()
        return response.status == 200 and json.loads(response.read(2048)) == release
    except (OSError, ValueError, http.client.HTTPException):
        return False
    finally:
        conn.close()


def main():
    parser = argparse.ArgumentParser(description="在本机打开 AP Physics 1 专项练习")
    parser.add_argument("--no-open", action="store_true", help="仅打印网址，保留浏览器当前页面")
    parser.add_argument("--port", type=int, default=8127, help="本机端口，默认为 8127")
    args = parser.parse_args()
    if not all(
        (DIST / item).exists()
        for item in ("index.html", "release.json", "data.js", "runtime.js", "local-practice/slices")
    ):
        raise SystemExit("缺少网站文件。请按 LOCAL_PRACTICE.md 中的说明重新构建。")
    manifest = json.loads((DIST / "release.json").read_text())
    handler = partial(LocalFiles, directory=str(DIST))
    server = None
    port = args.port
    try:
        server = ThreadingHTTPServer((HOST, port), handler)
    except OSError as error:
        if error.errno != errno.EADDRINUSE:
            raise
        if not is_current(port, manifest):
            print(f"端口 {port} 已被占用，改用临时端口。不同端口的练习记录分开保存。")
            server = ThreadingHTTPServer((HOST, 0), handler)
    if server:
        port = server.server_port
    url = f"http://{HOST}:{port}/?rev={manifest['release']}#practice"
    print(url, flush=True)
    if not server:
        if not args.no_open:
            webbrowser.open(url)
        return
    with server:
        print("练习时请保留此窗口，按 Control+C 停止服务。", flush=True)
        if not args.no_open:
            threading.Timer(0.25, webbrowser.open, args=(url,)).start()
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("本地服务已停止。")


if __name__ == "__main__":
    main()
