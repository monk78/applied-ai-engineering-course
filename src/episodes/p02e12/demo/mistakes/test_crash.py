from fastapi.testclient import TestClient

from research_assistant.dependencies import get_library
from research_assistant.main import app


class BrokenLibrary:
    def all(self):
        raise ConnectionError("The library is not reachable")


def test_a_crash_is_a_500(client):
    app.dependency_overrides[get_library] = BrokenLibrary
    client = TestClient(app)

    assert client.get("/papers").status_code == 500
