from sqlalchemy import func, select
from sqlalchemy.orm import Session

from embed import embed
from models import Chunk, engine


def by_meaning(question: str, limit: int) -> list[Chunk]:
    query = embed([question], kind="query")[0]
    nearest = select(Chunk).order_by(Chunk.embedding.cosine_distance(query)).limit(limit)
    with Session(engine) as session:
        return list(session.scalars(nearest))


def by_words(question: str, limit: int) -> list[Chunk]:
    document = func.to_tsvector("english", Chunk.text)
    query = func.websearch_to_tsquery("english", " or ".join(question.split()))
    best = (
        select(Chunk)
        .where(document.op("@@")(query))
        .order_by(func.ts_rank(document, query).desc())
        .limit(limit)
    )
    with Session(engine) as session:
        return list(session.scalars(best))
