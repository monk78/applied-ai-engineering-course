from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Research Assistant")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

papers = ["Adam", "BERT"]


class NewPaper(BaseModel):
    title: str


@app.get("/papers")
def list_papers():
    return papers[99]


@app.post("/papers", status_code=201)
def add_paper(new: NewPaper):
    papers.append(new.title)
    return new
