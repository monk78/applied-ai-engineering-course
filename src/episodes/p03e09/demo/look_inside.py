import json
import sys
from base64 import urlsafe_b64decode
from pathlib import Path

token = Path(sys.argv[1]).read_text().split()[-1]
header, content, signature = token.split(".")
print(json.loads(urlsafe_b64decode(header + "==")))
print(json.loads(urlsafe_b64decode(content + "==")))
