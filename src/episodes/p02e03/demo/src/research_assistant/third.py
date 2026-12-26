from typing import Annotated

from fastapi import FastAPI, Query

from research_assistant.papers import papers

app = FastAPI(title="Research Assistant")


@app.get("/papers/{paper_id}")
def get_paper(paper_id: int):
    return papers[paper_id]


@app.get("/papers")
def list_papers(
    since: int | None = None,
    limit: Annotated[int, Query(ge=1, le=100)] = 10,
):
    found = list(papers.values())
    if since is not None:
        found = [paper for paper in found if paper["year"] >= since]
    return found[:limit]
