import sys

import psycopg

from main import APP

action, email = sys.argv[1:]
with psycopg.connect(APP) as db:
    person, name = db.execute("SELECT id, name FROM people WHERE email = %s", [email]).fetchone()
    if action == "export":
        print(f"person {person}, {name}, {email}")
        query = "SELECT to_char(at, 'DD Mon'), question FROM questions WHERE person = %s ORDER BY at"
        for at, question in db.execute(query, [person]):
            print(f"  {at}  {question}")
    if action == "forget":
        db.execute("DELETE FROM people WHERE id = %s", [person])
        db.execute("INSERT INTO audit (person, action) VALUES (%s, 'forget')", [person])
        print(f"person {person} no longer has a name or questions")
