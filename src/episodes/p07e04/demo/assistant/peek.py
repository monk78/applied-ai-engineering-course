import sys

from assistant.secret_store import read_secret

for name, value in read_secret(sys.argv[1]).items():
    print(name, value[:3] + "..." + f" ({len(value)} characters)")
