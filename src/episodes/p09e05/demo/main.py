import sys

import psycopg

from answer import MODEL, search, write_answer

APP = "postgresql://assistant:only-for-development@localhost:5433/postgres"


def ask(db: psycopg.Connection, person: int, question: str) -> str:
    papers = search(question)
    with db.transaction():
        for paper in papers:
            db.execute(
                "INSERT INTO audit (person, action, paper, model) VALUES (%s, 'read', %s, %s)",
                [person, paper, MODEL],
            )
    answer = write_answer(question, papers)
    db.execute(
        "INSERT INTO questions (person, question, answer) VALUES (%s, %s, %s)",
        [person, question, answer],
    )
    return answer


if __name__ == "__main__":
    name, question = sys.argv[1:]
    with psycopg.connect(APP, autocommit=True) as db:
        person = db.execute("SELECT id FROM people WHERE name = %s", [name]).fetchone()[0]
        print(ask(db, person, question))
