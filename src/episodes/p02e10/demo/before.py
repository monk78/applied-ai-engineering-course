from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

papers = ["Adam", "BERT"]


class NewPaper(BaseModel):
    title: str


@app.get("/papers")
def list_papers():
    return papers


@app.post("/papers", status_code=201)
def add_paper(new: NewPaper):
    papers.append(new.title)
    return new
