import pytest

from research_assistant.models import Paper
from research_assistant.storage import load, save


@pytest.fixture
def papers():
    return [Paper("Adam", 15), Paper("BERT", 16)]


def test_papers_survive_the_round_trip(papers, tmp_path):
    file = tmp_path / "library.json"
    save(papers, file)
    assert load(file) == papers


def test_a_missing_file_is_an_empty_library(tmp_path):
    assert load(tmp_path / "nothing.json") == []
