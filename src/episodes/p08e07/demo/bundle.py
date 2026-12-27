import os
import platform
import re
import subprocess
import sys

SECRET = re.compile(r"(key|token|password|secret)", re.IGNORECASE)

print("== versions")
print("python", platform.python_version(), "on", platform.system(), platform.machine())

print("== settings")
for name, value in sorted(os.environ.items()):
    if value and name.startswith(("MODEL_", "CHAT_", "SSL_", "HTTP")):
        print(f"{name}={'*****' if SECRET.search(name) else value}")

print("== doctor")
sys.stdout.flush()
subprocess.run([sys.executable, "doctor.py"])
