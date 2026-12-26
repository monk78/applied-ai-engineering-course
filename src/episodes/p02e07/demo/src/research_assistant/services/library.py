import json
from pathlib import Path

from research_assistant.schemas import NewPaper


class DuplicatePaper(Exception):
    pass


class Library:
    """The rules for our papers. Knows nothing about HTTP."""

    def __init__(self, file: str):
        self.papers: list[dict] = json.loads(Path(file).read_text(encoding="utf-8"))

    def all(self) -> list[dict]:
        return self.papers

    def add(self, new: NewPaper) -> dict:
        if any(paper["title"].lower() == new.title.lower() for paper in self.papers):
            raise DuplicatePaper(new.title)
        paper = {"id": len(self.papers) + 1, **new.model_dump()}
        self.papers.append(paper)
        return paper
