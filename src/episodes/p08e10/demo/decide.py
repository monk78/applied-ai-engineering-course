import csv
from collections import defaultdict
from pathlib import Path

problems: dict[str, list[dict[str, str]]] = defaultdict(list)
for note in csv.DictReader(Path("notes.csv").open()):
    problems[note["problem"]].append(note)


def place(customers: int, hours: int) -> str:
    if hours < 2:
        return "say no"
    if customers == 1:
        return "keep it outside"
    return "build it in" if hours >= 20 else "make it a setting"


def total(notes: list[dict[str, str]]) -> int:
    return sum(int(note["hours"]) for note in notes)


for problem, notes in sorted(problems.items(), key=lambda item: -total(item[1])):
    customers = len({note["customer"] for note in notes})
    hours = total(notes)
    print(f"{place(customers, hours):18} {problem:33} {customers} of 3 customers, {hours:2} hours a month")
