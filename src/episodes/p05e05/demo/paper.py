from dataclasses import dataclass

from chunk import split
from parse import parse

SKIP = {"References", "Acknowledgements"}


@dataclass
class Chunk:
    section: str
    page: int
    text: str


def load(file: str, max_words: int = 120) -> list[Chunk]:
    return [
        Chunk(section.title, section.page, text)
        for section in parse(file)
        if section.title not in SKIP
        for text in split(section.text, max_words)
    ]
