from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: SecretStr
    secret_key: SecretStr
    model_url: str = "http://localhost:11434/v1"
    model_key: SecretStr = SecretStr("ollama")
    chat_model: str = "qwen3:4b-instruct"
    embedding_model: str = "nomic-embed-text"


settings = Settings()
