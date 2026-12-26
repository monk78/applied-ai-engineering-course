from research_assistant.papers import papers


class PaperNotFound(Exception):
    def __init__(self, paper_id: int):
        self.paper_id = paper_id


def find(paper_id: int) -> dict:
    if paper_id not in papers:
        raise PaperNotFound(paper_id)
    return papers[paper_id]
