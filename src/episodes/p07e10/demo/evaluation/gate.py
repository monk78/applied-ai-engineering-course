import json
import sys
from pathlib import Path

from assistant.answer import answer

CASES = json.loads(Path("evaluation/cases.json").read_text())
BASELINE = Path("evaluation/baseline.txt")

passed = 0
for case in CASES:
    text = answer(case["question"])
    good = all(word in text.lower() for word in case["expect"])
    passed += good
    print("ok  " if good else "BAD ", text.replace("\n", " ")[:90])

score = round(100 * passed / len(CASES))
if "--save" in sys.argv:
    BASELINE.write_text(f"{score}\n")
needed = int(BASELINE.read_text())
print(f"\n{score} percent, needed: {needed}")
if score < needed:
    sys.exit("BLOCKED: this version is worse")
print("This version may go out")
