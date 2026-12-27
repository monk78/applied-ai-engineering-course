from pydantic import SecretStr
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: SecretStr
    version: str = "development"
    model_url: str = "http://localhost:11434/v1"
    model_key: SecretStr = SecretStr("ollama")
    chat_model: str = "qwen3:4b-instruct"
    embedding_model: str = "nomic-embed-text"


settings = Settings()
