import pytest
from fastapi.testclient import TestClient

from research_assistant.dependencies import get_library, get_settings
from research_assistant.main import app
from research_assistant.services.library import Library
from research_assistant.settings import Settings


@pytest.fixture
def client(tmp_path):
    file = tmp_path / "library.json"
    file.write_text('[{"id": 1, "title": "Adam", "year": 2014}]')
    library = Library(str(file))
    settings = Settings(api_key="only-a-test")

    app.dependency_overrides[get_library] = lambda: library
    app.dependency_overrides[get_settings] = lambda: settings
    yield TestClient(app)
    app.dependency_overrides.clear()
