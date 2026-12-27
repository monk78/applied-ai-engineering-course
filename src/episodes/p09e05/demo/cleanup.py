import psycopg

from main import APP

DAYS = 30

with psycopg.connect(APP) as db:
    old = "DELETE FROM questions WHERE at < now() - make_interval(days => %s)"
    deleted = db.execute(old, [DAYS]).rowcount
    db.execute("INSERT INTO audit (action) VALUES (%s)", [f"cleanup: {deleted} questions"])
print(f"{deleted} questions were older than {DAYS} days, deleted")
