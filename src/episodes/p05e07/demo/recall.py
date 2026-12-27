import json
from collections.abc import Callable
from pathlib import Path

from hybrid import hybrid
from models import Chunk
from search import by_meaning, by_words

QUESTIONS = json.loads(Path("questions.json").read_text())


def missed(search: Callable[[str, int], list[Chunk]], limit: int = 4) -> list[str]:
    questions = []
    for item in QUESTIONS:
        chunks = search(item["question"], limit)
        if not any(item["evidence"] in chunk.text for chunk in chunks):
            questions.append(item["question"])
    return questions


def report(search: Callable[[str, int], list[Chunk]]) -> None:
    questions = missed(search)
    recall = 1 - len(questions) / len(QUESTIONS)
    print(f"{search.__name__:12} {recall:.0%}")
    for question in questions:
        print("    missed:", question)


if __name__ == "__main__":
    for search in (by_meaning, by_words, hybrid):
        report(search)
