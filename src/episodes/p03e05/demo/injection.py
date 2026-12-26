import psycopg

ADDRESS = "postgresql://assistant:only-for-development@localhost:5432/assistant"
typed_by_a_stranger = "x' OR 'a' = 'a"

with psycopg.connect(ADDRESS) as connection:
    bad = f"SELECT title FROM papers WHERE title = '{typed_by_a_stranger}'"
    print("f-string: ", connection.execute(bad).fetchall())

    good = "SELECT title FROM papers WHERE title = %s"
    print("parameter:", connection.execute(good, [typed_by_a_stranger]).fetchall())
