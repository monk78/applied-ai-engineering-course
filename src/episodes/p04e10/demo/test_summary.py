from fastapi.testclient import TestClient

from choose import get_llm
from llm import Answer, LLMError
from main import app


class FakeLLM:
    def answer(self, rules: str, question: str) -> Answer:
        return Answer("A short summary.", 7, "fake")


class BrokenLLM:
    def answer(self, rules: str, question: str) -> Answer:
        raise LLMError("no connection")


client = TestClient(app)


def test_summary() -> None:
    app.dependency_overrides[get_llm] = FakeLLM
    assert client.get("/summary").json()["text"] == "A short summary."


def test_model_is_down() -> None:
    app.dependency_overrides[get_llm] = BrokenLLM
    assert client.get("/summary").status_code == 503
