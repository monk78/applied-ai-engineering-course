import sys
import tomllib
from pathlib import Path

agenda = tomllib.loads(Path(sys.argv[1]).read_text())
problems = []

for block in agenda["block"]:
    print(f"{block['minutes']:4} min  {block['title']}")
    if block["title"] != "Break" and "result" not in block:
        problems.append(f"no result: {block['title']}")

planned = sum(block["minutes"] for block in agenda["block"])
if planned > agenda["minutes"] - 5:
    problems.append(f"{planned} of {agenda['minutes']} minutes planned, no room for delays")

ours = sum(block["minutes"] for block in agenda["block"] if block.get("who") == "us")
if ours > planned / 3:
    problems.append(f"we talk for {100 * ours // planned} percent of the time")

print("\n" + ("\n".join(f"- {problem}" for problem in problems) or "A good plan"))
