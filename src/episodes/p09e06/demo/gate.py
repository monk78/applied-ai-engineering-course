import csv
import tomllib
from pathlib import Path

GATE = tomllib.loads(Path("rollout.toml").read_text())["gate"]


def problems(week: dict[str, str]) -> list[str]:
    use = round(100 * int(week["active"]) / int(week["people"]))
    good = round(100 * int(week["good"]) / int(week["votes"]))
    found = []
    if use < GATE["use"]:
        found.append(f"only {use} percent use it")
    if good < GATE["good"]:
        found.append(f"only {good} percent good answers")
    if int(week["incidents"]) > GATE["incidents"]:
        found.append(f"{week['incidents']} incidents")
    return found


for week in csv.DictReader(Path("weeks.csv").open()):
    reasons = problems(week)
    decision = "WAIT: " + ", ".join(reasons) if reasons else "go on"
    print(f"week {week['week']}  {week['wave']:9}  {week['active']:>2} of {week['people']:>2}  {decision}")
