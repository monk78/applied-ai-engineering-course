import os
from pathlib import Path
from typing import Literal

from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict, TomlConfigSettingsSource


class Settings(BaseSettings):
    model_config = SettingsConfigDict(extra="forbid")

    name: str
    papers: Path
    papers_layout: Literal["flat", "by_year"] = "flat"
    model_url: str
    model_key: SecretStr = SecretStr("")
    show_page_images: bool = True

    @classmethod
    def settings_customise_sources(cls, settings_cls, env_settings, **others):
        file = TomlConfigSettingsSource(settings_cls, os.environ["CUSTOMER"])
        return env_settings, file


settings = Settings()
