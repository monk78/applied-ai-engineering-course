from research_assistant.main import app
from research_assistant.services.library import Library


def test_an_empty_library(client, tmp_path):
    file = tmp_path / "empty.json"
    file.write_text("[]")
    app.dependency_overrides[Library] = lambda: Library(str(file))

    assert client.get("/papers").json() == []
