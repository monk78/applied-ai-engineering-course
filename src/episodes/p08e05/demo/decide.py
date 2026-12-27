import csv
import sys
import tomllib
from pathlib import Path
from statistics import median

goal = tomllib.loads(Path("pilot.toml").read_text())["pass"]
rows = list(csv.DictReader(Path(sys.argv[1]).open()))

minutes = median(int(row["minutes"]) for row in rows)
wrong = 100 * sum(row["correct"] == "no" for row in rows) / len(rows)
still_there = len({row["person"] for row in rows if row["week"] == "2"})

checks = [
    (f"{minutes:.0f} minutes, half of the questions are faster", minutes <= goal["median_minutes"]),
    (f"{wrong:.0f} percent wrong answers", wrong <= goal["wrong_percent"]),
    (f"{still_there} of 3 people still use it in week 2", still_there >= goal["people_in_week_2"]),
]
for text, good in checks:
    print("PASS " if good else "FAIL ", text)
print(f"\n{len(rows)} questions. The pilot has {'passed' if all(good for _, good in checks) else 'failed'}.")
