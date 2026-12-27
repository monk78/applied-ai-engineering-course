from collections.abc import Iterator
from time import monotonic

import structlog
from opentelemetry import trace
from prometheus_client import Histogram

from assistant.llm import stream
from assistant.search import hybrid

log = structlog.get_logger()
tracer = trace.get_tracer("assistant")
FIRST_WORD = Histogram(
    "first_word_seconds", "Until the first word", buckets=[1, 2, 5, 10, 30]
)

RULES = """You answer questions about research papers.
Use only the sources below. After each sentence, cite its source, like [1].
If the sources do not contain the answer, reply only: I can't find that in your papers.
Answer in one or two sentences."""


def answer(question: str) -> Iterator[str]:
    start = monotonic()
    with tracer.start_as_current_span("search"):
        sources = hybrid(question, 3)
    numbered = "\n\n".join(
        f"[{number}] {source.text}" for number, source in enumerate(sources, start=1)
    )

    first, pieces = None, 0
    span = tracer.start_span("write answer")
    for piece in stream(RULES, f"Sources:\n\n{numbered}\n\nQuestion: {question}"):
        if first is None:
            first = monotonic() - start
            FIRST_WORD.observe(first)
            span.add_event("first word")
        pieces += 1
        yield piece
    span.set_attribute("pieces", pieces)
    span.end()
    yield "\n"
    for number, source in enumerate(sources, start=1):
        yield f"[{number}] {source.paper}, page {source.page}\n"

    log.info(
        "answered",
        first_word=round(first or 0, 1),
        seconds=round(monotonic() - start, 1),
        pieces=pieces,
        papers=[source.paper for source in sources],
    )
