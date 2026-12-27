from collections.abc import Iterable
from pathlib import Path
from typing import Protocol

from settings import settings


class Papers(Protocol):
    def names(self) -> Iterable[str]: ...


class FlatFolder:
    def names(self) -> Iterable[str]:
        return sorted(file.stem for file in settings.papers.glob("*.pdf"))


class YearFolders:
    def names(self) -> Iterable[str]:
        files: list[Path] = sorted(settings.papers.glob("*/*.pdf"))
        return [f"{file.stem} ({file.parent.name})" for file in files]


papers: Papers = {"flat": FlatFolder, "by_year": YearFolders}[settings.papers_layout]()
