import json
import sys
from base64 import urlsafe_b64decode

header, content, signature = sys.argv[1].split(".")
print(json.loads(urlsafe_b64decode(header + "==")))
print(json.loads(urlsafe_b64decode(content + "==")))
