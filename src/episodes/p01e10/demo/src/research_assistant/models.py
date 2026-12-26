from dataclasses import dataclass, field


@dataclass
class Chunk:
    text: str
    position: int


@dataclass
class Paper:
    title: str
    pages: int
    chunks: list[Chunk] = field(default_factory=list)

    def reading_time(self) -> int:
        """Return a rough reading time in minutes."""
        return self.pages * 2


def find(papers: list[Paper], title: str) -> Paper | None:
    """Return the paper with this title, or None."""
    for paper in papers:
        if paper.title == title:
            return paper
    return None
