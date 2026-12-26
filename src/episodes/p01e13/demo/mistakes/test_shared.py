from research_assistant.models import Paper

paper = Paper("Adam", 15)


def test_first():
    paper.split("one two", size=2)
    assert len(paper.chunks) == 1


def test_second():
    paper.split("three four", size=2)
    assert len(paper.chunks) == 1
