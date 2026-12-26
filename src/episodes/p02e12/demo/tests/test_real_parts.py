from fastapi.testclient import TestClient

from research_assistant.main import app


def test_starts_with_the_real_library(monkeypatch):
    monkeypatch.setenv("ASSISTANT_API_KEY", "only-a-test")
    client = TestClient(app)

    assert client.get("/health").json() == {"status": "ok"}
    assert len(client.get("/papers").json()) == 2
