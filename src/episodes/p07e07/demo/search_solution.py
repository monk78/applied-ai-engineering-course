from opentelemetry import trace
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from assistant.llm import embed
from assistant.models import Chunk, engine

tracer = trace.get_tracer("assistant")


def by_meaning(question: str, limit: int) -> list[Chunk]:
    with tracer.start_as_current_span("embed question"):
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
    return [chunks[id] for id in best[:limit]]
