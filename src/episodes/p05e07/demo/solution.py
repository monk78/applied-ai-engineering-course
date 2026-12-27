from hybrid import hybrid
from models import Chunk
from recall import report
from rerank import rerank


def reranked(question: str, limit: int) -> list[Chunk]:
    return rerank(question, hybrid(question))[:limit]


report(reranked)
