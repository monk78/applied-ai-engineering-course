import pytest

from research_assistant.importing import import_paper


@pytest.mark.parametrize("text", ["", "   ", "\n"])
def test_an_empty_text_is_rejected(text):
    with pytest.raises(ValueError):
        import_paper("Adam", lambda title: text)
