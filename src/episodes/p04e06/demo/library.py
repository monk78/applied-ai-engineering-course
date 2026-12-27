PAPERS = [
    {"title": "Adam", "year": 2014, "status": "read"},
    {"title": "BERT", "year": 2018, "status": "read"},
    {"title": "RAG", "year": 2020, "status": "unread"},
    {"title": "LoRA", "year": 2021, "status": "unread"},
]


def find_papers(status: str) -> list[dict]:
    return [paper for paper in PAPERS if paper["status"] == status]
