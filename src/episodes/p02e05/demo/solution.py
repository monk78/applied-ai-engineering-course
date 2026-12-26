from fastapi import FastAPI, HTTPException

from research_assistant.papers import papers
from research_assistant.schemas import NewPaper, Paper

app = FastAPI()


@app.post("/papers", response_model=Paper, status_code=201)
def add_paper(paper: NewPaper):
    if any(paper.title.lower() == known["title"].lower() for known in papers.values()):
        raise HTTPException(status_code=409, detail=f"{paper.title} is already here")
    paper_id = max(papers) + 1
    papers[paper_id] = {"id": paper_id, **paper.model_dump()}
    return papers[paper_id]
