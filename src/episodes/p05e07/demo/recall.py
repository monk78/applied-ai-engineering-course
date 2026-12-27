import json
from collections.abc import Callable
from pathlib import Path

from hybrid import hybrid
from models import Chunk
from search import by_meaning, by_words

QUESTIONS = json.loads(Path("questions.json").read_text())


def recall(search: Callable[[str, int], list[Chunk]], limit: int = 4) -> float:
    found = 0
    for item in QUESTIONS:
        chunks = search(item["question"], limit)
        if any(item["evidence"] in chunk.text for chunk in chunks):
            found += 1
    return found / len(QUESTIONS)


if __name__ == "__main__":
    for search in (by_meaning, by_words, hybrid):
        print(f"{search.__name__:12} {recall(search):.0%}")
