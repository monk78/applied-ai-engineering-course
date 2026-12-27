from typing import Literal

from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")

    llm_provider: Literal["ollama", "hosted"]
    ollama_model: str
    hosted_url: str
    hosted_key: SecretStr
    hosted_model: str
