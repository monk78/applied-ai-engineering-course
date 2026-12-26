from sqlalchemy import create_engine, text

from research_assistant.settings import Settings

engine = create_engine(
    Settings().database_url, pool_size=2, max_overflow=0, pool_timeout=3
)

for number in range(1, 4):
    connection = engine.connect()
    connection.execute(text("SELECT 1"))
    print("Request", number, "is done")
