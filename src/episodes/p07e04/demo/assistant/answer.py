from collections.abc import Iterator

from assistant.llm import stream
from assistant.search import hybrid

RULES = """You answer questions about research papers.
Use only the sources below. After each sentence, cite its source, like [1].
If the sources do not contain the answer, reply only: I can't find that in your papers.
Answer in one or two sentences."""


def answer(question: str) -> Iterator[str]:
    sources = hybrid(question, 3)
    numbered = "\n\n".join(
        f"[{number}] {source.text}" for number, source in enumerate(sources, start=1)
    )
    yield from stream(RULES, f"Sources:\n\n{numbered}\n\nQuestion: {question}")
    yield "\n"
    for number, source in enumerate(sources, start=1):
        yield f"[{number}] {source.paper}, page {source.page}\n"
