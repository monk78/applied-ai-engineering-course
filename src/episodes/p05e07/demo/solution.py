from hybrid import hybrid
from models import Chunk
from recall import recall
from rerank import rerank


def reranked(question: str, limit: int) -> list[Chunk]:
    return rerank(question, hybrid(question))[:limit]


print(f"reranked     {recall(reranked):.0%}")
