import hashlib
from collections.abc import Iterator

from sqlalchemy.orm import Session

from assistant.llm import Usage, stream
from assistant.models import SavedAnswer, engine
from assistant.search import hybrid
from assistant.settings import settings

VERSION = "2026-12-27"  # change it with the papers, the rules or the model
RULES = """You answer questions about research papers.
Use only the sources below. After each sentence, cite its source, like [1].
If the sources do not contain the answer, reply only: I can't find that in your papers.
Answer in one or two sentences."""


def cache_key(question: str) -> str:
    normal = " ".join(question.lower().strip(" ?").split())
    parts = [VERSION, settings.chat_model, str(settings.sources), normal]
    return hashlib.sha256("|".join(parts).encode()).hexdigest()


def answer(question: str, usage: Usage) -> Iterator[str]:
    key = cache_key(question)
    if settings.answer_cache:
        with Session(engine) as session:
            if saved := session.get(SavedAnswer, key):
                yield saved.text
                return

    sources = hybrid(question, settings.sources)
    numbered = "\n\n".join(f"[{n}] {source.text}" for n, source in enumerate(sources, start=1))
    text = ""
    for piece in stream(RULES, f"Sources:\n\n{numbered}\n\nQuestion: {question}", usage):
        text += piece
        yield piece

    if settings.answer_cache:
        with Session(engine) as session:
            session.merge(SavedAnswer(key=key, text=text))
            session.commit()
