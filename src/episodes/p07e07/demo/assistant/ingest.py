from sqlalchemy import delete
from sqlalchemy.orm import Session

from assistant.chunk import split
from assistant.llm import embed
from assistant.models import Chunk
from assistant.parse import parse

SKIP = {"References", "Acknowledgements", "Acknowledgments", "Funding"}


def ingest(session: Session, paper: str) -> None:
    chunks = [
        Chunk(paper=paper, section=section.title, page=section.page, text=piece)
        for section in parse(f"papers/{paper}.pdf")
        if section.text and section.title not in SKIP
        for piece in split(section.text)
    ]
    vectors = embed([f"{chunk.section}: {chunk.text}" for chunk in chunks])
    for chunk, vector in zip(chunks, vectors, strict=True):
        chunk.embedding = vector
    session.execute(delete(Chunk).where(Chunk.paper == paper))
    session.add_all(chunks)
