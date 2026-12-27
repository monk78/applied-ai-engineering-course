from models import Chunk
from search import by_meaning, by_words


def hybrid(question: str, limit: int = 8) -> list[Chunk]:
    scores: dict[int, float] = {}
    chunks: dict[int, Chunk] = {}
    for ranking in (by_meaning(question, 10), by_words(question, 10)):
        for place, chunk in enumerate(ranking, start=1):
            chunks[chunk.id] = chunk
            scores[chunk.id] = scores.get(chunk.id, 0) + 1 / (60 + place)
    best = sorted(scores, key=lambda id: scores[id], reverse=True)
    return [chunks[id] for id in best[:limit]]
