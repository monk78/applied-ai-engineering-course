from pathlib import Path

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql+psycopg://assistant@db:5432/assistant"
    store_url: str = "http://store:8200"
    token_file: Path = Path("/run/secrets/token")
    model_url: str = "http://localhost:11434/v1"
    chat_model: str = "qwen3:4b-instruct"
    embedding_model: str = "nomic-embed-text"


settings = Settings()
