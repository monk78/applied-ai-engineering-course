from sqlalchemy import func, select
from sqlalchemy.orm import Session

from assistant.llm import embed
from assistant.models import Chunk


def by_meaning(
    session: Session, vector: list[float], limit: int, scan: str = "strict_order"
) -> list[Chunk]:
    session.execute(select(func.set_config("hnsw.iterative_scan", scan, True)))
    nearest = select(Chunk).order_by(Chunk.embedding.cosine_distance(vector)).limit(limit)
    return list(session.scalars(nearest))


def by_words(session: Session, question: str, limit: int) -> list[Chunk]:
    document = func.to_tsvector("english", Chunk.text)
    query = func.websearch_to_tsquery("english", " or ".join(question.split()))
    best = (
        select(Chunk)
        .where(document.op("@@")(query))
        .order_by(func.ts_rank(document, query).desc())
        .limit(limit)
    )
    return list(session.scalars(best))


def hybrid(session: Session, question: str, limit: int = 3, per_paper: int = 2) -> list[Chunk]:
    vector = embed([question], kind="query")[0]
    scores: dict[Chunk, float] = {}
    for ranking in (by_meaning(session, vector, 10), by_words(session, question, 10)):
        for place, chunk in enumerate(ranking, start=1):
            scores[chunk] = scores.get(chunk, 0) + 1 / (60 + place)
    picked: list[Chunk] = []
    for chunk in sorted(scores, key=scores.get, reverse=True):
        if [other.paper_id for other in picked].count(chunk.paper_id) < per_paper:
            picked.append(chunk)
    return picked[:limit]
