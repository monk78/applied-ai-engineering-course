from collections.abc import Callable

from research_assistant.models import Paper


def import_paper(title: str, fetch: Callable[[str], str]) -> Paper:
    """Fetch a text, and turn it into a paper with chunks."""
    text = fetch(title)
    if not text:
        raise ValueError(f"{title} is empty")
    paper = Paper(title, pages=1)
    paper.split(text, size=4)
    return paper
