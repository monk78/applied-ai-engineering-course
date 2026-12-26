import psycopg

ADDRESS = "postgresql://assistant:only-for-development@localhost:5432/assistant"

with psycopg.connect(ADDRESS) as connection:
    rows = connection.execute("SELECT id, title FROM papers WHERE year >= %s", [2018])
    for row in rows:
        print(row[0], row[1])
