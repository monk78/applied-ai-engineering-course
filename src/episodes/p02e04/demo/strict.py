from fastapi import FastAPI
from pydantic import BaseModel, ConfigDict

app = FastAPI()


class NewPaper(BaseModel):
    model_config = ConfigDict(extra="forbid")

    title: str
    pages: int | None = None


@app.post("/papers")
def add_paper(paper: NewPaper):
    return paper
