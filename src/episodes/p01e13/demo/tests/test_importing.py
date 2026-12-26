from research_assistant.importing import import_paper


def fake_fetch(title):
    return "Adam adapts the step size of every weight"


def test_import_creates_chunks():
    paper = import_paper("Adam", fake_fetch)
    assert paper.title == "Adam"
    assert len(paper.chunks) == 2
