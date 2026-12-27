import re

from prototype import answer


def test_jonas_can_check_every_answer():
    """Given a question that our papers answer, he sees the paper and the page."""
    assert re.search(r"\[.+\.pdf, page \d+\]", answer("Does a nap help the memory?"))


def test_it_never_guesses():
    """Given a question that no paper answers, it says so."""
    assert "can't find" in answer("Does chocolate help against tiredness?")


def test_he_can_read_it_at_a_glance():
    """An answer has at most 40 words."""
    assert len(answer("What does coffee do to our sleep?").split()) <= 40
