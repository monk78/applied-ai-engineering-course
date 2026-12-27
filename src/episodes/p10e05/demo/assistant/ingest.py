from sqlalchemy import delete
from sqlalchemy.orm import Session

from assistant.chunk import split
from assistant.llm import embed
from assistant.models import Chunk, Paper
from assistant.parse import parse

SKIP = {"References", "Acknowledgements", "Acknowledgments", "Funding"}


def read(name: str, file: str) -> list[Chunk]:
    chunks = [
        Chunk(section=section.title, page=section.page, text=piece)
        for section in parse(file)
        if section.text and section.title not in SKIP
        for piece in split(section.text)
    ]
    if not chunks:
        raise ValueError(f"There is no text in {name}. Is it a scan?")
    vectors = embed([f"{chunk.section}: {chunk.text}" for chunk in chunks])
    for chunk, vector in zip(chunks, vectors, strict=True):
        chunk.embedding = vector
    return chunks


def save(session: Session, name: str, team: str, chunks: list[Chunk]) -> None:
    session.execute(delete(Paper).where(Paper.name == name, Paper.team == team))
    session.add(Paper(name=name, team=team, chunks=chunks))
