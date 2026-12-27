import sys

from langgraph.store.postgres import PostgresStore

from chat import DATABASE

user, *fact = sys.argv[1:]
with PostgresStore.from_conn_string(DATABASE) as store:
    store.setup()
    if fact:
        store.put(("users", user), "language", {"text": fact[0]})
    for item in store.search(("users", user)):
        print(item.key, item.value)
