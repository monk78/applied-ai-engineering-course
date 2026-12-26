from research_assistant.models import Paper


def test_split_cuts_a_text_into_chunks():
    paper = Paper("Adam", 15)
    paper.split("one two three four", size=2)
    assert paper.chunks == ["one two", "three four"]


def test_split_keeps_the_last_words():
    paper = Paper("Adam", 15)
    paper.split("one two three", size=2)
    assert paper.chunks == ["one two", "three"]
