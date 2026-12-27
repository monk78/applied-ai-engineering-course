import json
import sys
from pathlib import Path

file = Path("evaluation/cases.json")
cases = json.loads(file.read_text())
cases.append({"question": sys.argv[1], "expect": sys.argv[2:]})
file.write_text(json.dumps(cases, indent=2))
print(f"{len(cases)} cases now")
