from time import perf_counter

from sqlalchemy import NullPool, create_engine, text

from research_assistant.settings import Settings

url = Settings().database_url


def measure(name: str, **options) -> None:
    engine = create_engine(url, **options)
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))

    start = perf_counter()
    for _ in range(200):
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
    print(f"{name:<22}{(perf_counter() - start) / 200 * 1000:5.1f} ms per question")


measure("A new connection", poolclass=NullPool)
measure("From the pool")
