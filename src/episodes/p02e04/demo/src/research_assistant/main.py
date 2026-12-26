from fastapi import FastAPI

from research_assistant.papers import papers
from research_assistant.schemas import NewPaper

app = FastAPI(title="Research Assistant")


@app.get("/papers/{paper_id}")
def get_paper(paper_id: int):
    return papers[paper_id]


@app.post("/papers")
def add_paper(paper: NewPaper):
    paper_id = max(papers) + 1
    papers[paper_id] = paper.model_dump()
    return {"id": paper_id, **papers[paper_id]}
