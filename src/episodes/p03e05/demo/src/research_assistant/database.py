from sqlalchemy import create_engine

engine = create_engine(
    "postgresql+psycopg://assistant:only-for-development@localhost:5432/assistant"
)
