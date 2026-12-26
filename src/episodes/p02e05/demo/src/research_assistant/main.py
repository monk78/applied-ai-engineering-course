from fastapi import FastAPI, HTTPException

from research_assistant.papers import papers
from research_assistant.schemas import NewPaper, Paper

app = FastAPI(title="Research Assistant")


@app.get("/papers/{paper_id}", response_model=Paper)
def get_paper(paper_id: int):
    if paper_id not in papers:
        raise HTTPException(status_code=404, detail=f"There is no paper {paper_id}")
    return papers[paper_id]


@app.post("/papers", response_model=Paper, status_code=201)
def add_paper(paper: NewPaper):
    paper_id = max(papers) + 1
    papers[paper_id] = {"id": paper_id, **paper.model_dump()}
    return papers[paper_id]


@app.delete("/papers/{paper_id}", status_code=204)
def delete_paper(paper_id: int):
    if paper_id not in papers:
        raise HTTPException(status_code=404, detail=f"There is no paper {paper_id}")
    del papers[paper_id]
