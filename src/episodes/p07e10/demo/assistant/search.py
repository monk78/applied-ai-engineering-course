from sqlalchemy import func, select
from sqlalchemy.orm import Session

from assistant.llm import embed
from assistant.models import Chunk, engine
from assistant.settings import settings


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


def hybrid(question: str, limit: int = 8) -> list[Chunk]:
    scores: dict[int, float] = {}
    chunks: dict[int, Chunk] = {}
    for ranking in (by_meaning(question, 10), by_words(question, 10)):
        for place, chunk in enumerate(ranking, start=1):
            chunks[chunk.id] = chunk
            scores[chunk.id] = scores.get(chunk.id, 0) + 1 / (60 + place)
    best = sorted(scores, key=lambda id: scores[id], reverse=True)
    picked: list[Chunk] = []
    for id in best:
        papers = [chunk.paper for chunk in picked]
        if papers.count(chunks[id].paper) < settings.per_paper:
            picked.append(chunks[id])
    return picked[:limit]
