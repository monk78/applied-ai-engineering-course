import tomllib
from pathlib import Path

OURS = {"Sam", "you"}
tasks = tomllib.loads(Path("handover.toml").read_text())["tasks"]

missing = 0
for task, people in tasks.items():
    theirs = [name for name in people if name not in OURS]
    missing += len(theirs) < 2
    state = {0: "NOBODY", 1: "only one"}.get(len(theirs), "ok")
    print(f"{state:9} {task:22} {', '.join(theirs)}")

print(f"\n{missing} of {len(tasks)} tasks still depend on us, or on one person")
