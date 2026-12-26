from research_assistant.library import Library
from research_assistant.main import app, get_library

app.dependency_overrides[get_library] = lambda: Library("test_library.json")
