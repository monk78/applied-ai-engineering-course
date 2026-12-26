import json
from pathlib import Path


class Library:
    """All papers from one file."""

    def __init__(self, file: str):
        self.papers = json.loads(Path(file).read_text(encoding="utf-8"))

    def all(self) -> list[dict]:
        return self.papers

    def find(self, paper_id: int) -> dict | None:
        return next((paper for paper in self.papers if paper["id"] == paper_id), None)
