from pathlib import Path

from assistant.llm import ask_model
from assistant.search import hybrid
from assistant.settings import settings


def answer(question: str) -> str:
    rules = Path("prompts/answer.txt").read_text()
    sources = hybrid(question, settings.sources)
    numbered = "\n\n".join(f"[{n}] {source.text}" for n, source in enumerate(sources, start=1))
    return ask_model(rules, f"Sources:\n\n{numbered}\n\nQuestion: {question}")
