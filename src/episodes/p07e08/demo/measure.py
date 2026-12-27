from pathlib import Path
from statistics import mean
from time import monotonic

from assistant.answer import answer
from assistant.llm import Usage


def percentile(values: list[float], percent: int) -> float:
    ordered = sorted(values)
    return ordered[round(len(ordered) * percent / 100) - 1]


waits, dollars = [], []
for question in Path("questions.txt").read_text().splitlines():
    usage, start = Usage(), monotonic()
    pieces = answer(question, usage)
    next(pieces)
    waits.append(monotonic() - start)
    for _ in pieces:
        pass
    dollars.append(usage.dollars)

print("first word, sorted:", *(f"{wait:.0f}" for wait in sorted(waits)))
print(f"mean {mean(waits):4.1f} s")
print(f"p50  {percentile(waits, 50):4.1f} s")
print(f"p95  {percentile(waits, 95):4.1f} s")
print(f"cost {mean(dollars) * 1000:.2f} dollars for 1000 questions")
