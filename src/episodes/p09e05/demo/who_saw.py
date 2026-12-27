import sys

import psycopg

AUDITOR = "postgresql://auditor:only-for-development@localhost:5433/postgres"

with psycopg.connect(AUDITOR) as db:
    rows = db.execute(
        """SELECT to_char(audit.at, 'DD Mon, HH24:MI'), coalesce(people.name, '(deleted)'), person
        FROM audit LEFT JOIN people ON people.id = audit.person
        WHERE paper = %s ORDER BY audit.at""",
        [sys.argv[1]],
    )
    for at, name, person in rows:
        print(f"{at}  person {person}  {name}")
