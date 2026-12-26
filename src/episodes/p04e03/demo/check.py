import re
import sys
from pathlib import Path

from summarize import summarize

PRAISE = {"powerful", "robust", "seamless", "seamlessly", "significant", "significantly", "crucial"}

CHECKS = {
    "two sentences": lambda s: len(re.findall(r"[.!?](?:\s|$)", s)) == 2,
    "at most 40 words": lambda s: len(s.split()) <= 40,
    "no praise": lambda s: not PRAISE & set(re.findall(r"\w+", s.lower())),
}

results = []
for paper in sorted(Path("papers").glob("*.txt")):
    summary = summarize(paper.read_text(), sys.argv[1])
    for name, check in CHECKS.items():
        ok = check(summary)
        results.append(ok)
        print(f"{'ok  ' if ok else 'FAIL'}  {paper.stem:10}  {name}")
print(f"{sum(results)} of {len(results)} checks passed")
