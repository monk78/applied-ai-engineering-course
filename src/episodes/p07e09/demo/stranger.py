from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import unquote


class Stranger(BaseHTTPRequestHandler):
    def do_GET(self) -> None:
        print("someone's browser sent me:", unquote(self.path), flush=True)
        self.send_response(204)
        self.end_headers()

    def log_message(self, format: str, *args: object) -> None:
        pass


print("waiting on port 9000", flush=True)
HTTPServer(("localhost", 9000), Stranger).serve_forever()
