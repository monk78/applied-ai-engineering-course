from research_assistant.models import Paper


def longest(papers: list[Paper]) -> Paper | None:
    if not papers:
        return None
    return max(papers, key=lambda paper: paper.pages)


winner = longest([Paper("Adam", 15), Paper("BERT", 16)])
if winner is not None:
    print(winner.title)
