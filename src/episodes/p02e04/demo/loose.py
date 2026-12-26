from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()


class NewPaper(BaseModel):
    title: str
    pages: int | None = None


@app.post("/papers")
def add_paper(paper: NewPaper):
    return paper
