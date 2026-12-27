from dataclasses import dataclass
from typing import Protocol


@dataclass
class Answer:
    text: str
    tokens: int
    model: str


class LLM(Protocol):
    def answer(self, rules: str, question: str) -> Answer: ...


class LLMError(Exception):
    """The model gave no answer, whoever runs it."""
