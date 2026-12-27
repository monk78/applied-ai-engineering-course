import sys

import psycopg
from openai import OpenAI

ADMIN = "postgresql://postgres:only-for-development@localhost:5433/postgres"
APP = "postgresql://assistant:only-for-development@localhost:5433/postgres"
TEAMS = {"Jonas": ["everybody", "sleep-lab"], "Maria": ["everybody", "sleep-lab", "management"]}

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")


def embed(text: str) -> str:
    return str(client.embeddings.create(model="nomic-embed-text", input=text).data[0].embedding)


def nearest(db: psycopg.Connection, question: str) -> list[tuple[str, str]]:
    query = "SELECT paper, text FROM chunks ORDER BY embedding <=> %s::vector LIMIT 3"
    return db.execute(query, [embed(f"search_query: {question}")]).fetchall()


def filter_after(db: psycopg.Connection, question: str, teams: list[str]) -> list[tuple[str, str]]:
    rows = db.execute("SELECT paper FROM access WHERE team = ANY(%s)", [teams]).fetchall()
    mine = {paper for (paper,) in rows}
    return [found for found in nearest(db, question) if found[0] in mine]


def filter_inside(db: psycopg.Connection, question: str, teams: list[str]) -> list[tuple[str, str]]:
    query = """
        SELECT paper, text FROM chunks
        WHERE paper IN (SELECT paper FROM access WHERE team = ANY(%s))
        ORDER BY embedding <=> %s::vector LIMIT 3"""
    return db.execute(query, [teams, embed(f"search_query: {question}")]).fetchall()


def with_policy(db: psycopg.Connection, question: str, teams: list[str]) -> list[tuple[str, str]]:
    with db.transaction():
        db.execute("SELECT set_config('app.teams', %s, true)", [",".join(teams)])
        return nearest(db, question)


if __name__ == "__main__":
    way, person, question = sys.argv[1:]
    with psycopg.connect(APP) as db:
        match way:
            case "nearest":
                found = nearest(db, question)
            case "after":
                found = filter_after(db, question, TEAMS[person])
            case "inside":
                found = filter_inside(db, question, TEAMS[person])
            case "policy":
                found = with_policy(db, question, TEAMS[person])
    for paper, text in found:
        print(f"{paper:12} {text}")
    print(f"{len(found)} found")
