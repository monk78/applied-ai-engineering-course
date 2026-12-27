from pathlib import Path

from sqlalchemy import text
from sqlalchemy.orm import Session

from chunk import split
from embed import embed
from models import Base, Chunk, engine
from parse import parse

SKIP = {"References", "Acknowledgements", "Acknowledgments", "Funding"}


def read(file: Path) -> list[Chunk]:
    return [
        Chunk(paper=file.stem, section=section.title, page=section.page, text=piece)
        for section in parse(str(file))
        if section.text and section.title not in SKIP
        for piece in split(section.text)
    ]


with Session(engine) as session:
    session.execute(text("CREATE EXTENSION IF NOT EXISTS vector"))
    session.commit()
    Base.metadata.create_all(engine)

    for file in sorted(Path("papers").glob("*.pdf")):
        chunks = read(file)
        vectors = embed([f"{chunk.section}: {chunk.text}" for chunk in chunks])
        for chunk, vector in zip(chunks, vectors, strict=True):
            chunk.embedding = vector
        session.add_all(chunks)
        print(f"{file.stem:10} {len(chunks):3} chunks")
    session.commit()
