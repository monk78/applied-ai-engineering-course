import csv
from collections import defaultdict
from pathlib import Path
from statistics import median

rows = list(csv.DictReader(Path("observed.csv").open()))

steps: dict[str, int] = defaultdict(int)
tasks: dict[str, int] = defaultdict(int)
for row in rows:
    steps[row["step"]] += int(row["minutes"])
    tasks[row["task"]] += int(row["minutes"])

total = sum(steps.values())
for step, minutes in sorted(steps.items(), key=lambda item: item[1], reverse=True):
    share = 100 * minutes // total
    print(f"{step:27} {minutes:4} min  {share:3}%  {'█' * (share // 2)}")

print(f"\nminutes per task: {sorted(tasks.values())}, median {median(tasks.values()):.0f}")
