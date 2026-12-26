from functools import lru_cache
from typing import Annotated

from fastapi import Depends

from research_assistant.services.library import Library
from research_assistant.settings import Settings


@lru_cache
def get_settings() -> Settings:
    return Settings()


@lru_cache
def get_library() -> Library:
    return Library(get_settings().library_file)


SettingsDep = Annotated[Settings, Depends(get_settings)]
LibraryDep = Annotated[Library, Depends(get_library)]
