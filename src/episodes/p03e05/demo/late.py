from sqlalchemy import create_engine, text

engine = create_engine("postgresql+psycopg://assistant:wrong@localhost:5432/assistant")
print("The engine is ready")

with engine.connect() as connection:
    connection.execute(text("SELECT 1"))
