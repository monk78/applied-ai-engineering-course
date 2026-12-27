from langgraph.store.postgres import PostgresStore

from chat import DATABASE


def rules_for(user: str) -> dict:
    with PostgresStore.from_conn_string(DATABASE) as store:
        item = store.get(("users", user), "language")
    language = item.value["text"] if item else "Answer in English"
    return {"role": "system", "content": f"Answer in one short sentence. {language}."}
