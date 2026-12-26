from fastapi import FastAPI
from pydantic import BaseModel, ConfigDict, Field, HttpUrl

app = FastAPI()


class NewPaper(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    title: str = Field(min_length=1, max_length=200)
    link: HttpUrl | None = None


@app.post("/papers")
def add_paper(paper: NewPaper):
    return paper
