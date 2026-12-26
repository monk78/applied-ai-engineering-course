import json
from dataclasses import asdict
from pathlib import Path

from research_assistant.models import Paper


def save(papers: list[Paper], path: Path) -> None:
    path.write_text(json.dumps([asdict(paper) for paper in papers]))


def load(path: Path) -> list[Paper]:
    if not path.exists():
        return []
    return [Paper(**data) for data in json.loads(path.read_text())]
