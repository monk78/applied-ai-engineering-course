from fastapi import FastAPI

from research_assistant.papers import papers

app = FastAPI(title="Research Assistant")


@app.get("/papers/{paper_id}")
def get_paper(paper_id: int):
    return papers[paper_id]


@app.get("/papers")
def list_papers(since: int | None = None, limit: int = 10):
    found = list(papers.values())
    if since is not None:
        found = [paper for paper in found if paper["year"] >= since]
    return found[:limit]
