import csv
from pathlib import Path

for row in csv.DictReader(Path("decisions.csv").open()):
    missing = [name for name in ("owner", "until") if not row[name]]
    status = "OPEN, no " + " and no ".join(missing) if missing else f"{row['owner']}, {row['until']}"
    print(f"{row['decision']:37} {status}")
