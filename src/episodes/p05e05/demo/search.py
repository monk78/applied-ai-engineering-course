from sqlalchemy import select
from sqlalchemy.orm import Session

from embed import embed
from models import Chunk, engine


def search(question: str, limit: int = 4) -> list[Chunk]:
    query = embed([question], kind="query")[0]
    nearest = select(Chunk).order_by(Chunk.embedding.cosine_distance(query)).limit(limit)
    with Session(engine) as session:
        return list(session.scalars(nearest))
