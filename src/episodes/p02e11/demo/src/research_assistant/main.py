from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Research Assistant")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class NewPaper(BaseModel):
    title: str = Field(min_length=3)


class Paper(NewPaper):
    id: int


papers = [Paper(id=1, title="Adam"), Paper(id=2, title="BERT")]


@app.get("/papers")
def list_papers() -> list[Paper]:
    return papers


@app.post("/papers", status_code=201)
def add_paper(new: NewPaper) -> Paper:
    paper = Paper(id=len(papers) + 1, title=new.title)
    papers.append(paper)
    return paper
