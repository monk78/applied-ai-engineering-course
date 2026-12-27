from fastapi.testclient import TestClient

from assistant.chunk import split
from assistant.main import app

client = TestClient(app)


def test_chunks_overlap():
    assert split("One two. Three four. Five six.", max_words=4) == [
        "One two. Three four.",
        "Three four. Five six.",
    ]


def test_health():
    assert client.get("/health").json() == {"status": "ok"}


def test_refuses_strange_names():
    response = client.post("/papers", files={"file": ("a/../b c.pdf", b"")})
    assert response.status_code == 422
