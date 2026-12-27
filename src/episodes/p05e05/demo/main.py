from fastapi import FastAPI
from pydantic import BaseModel

from rag import answer

app = FastAPI()


class Question(BaseModel):
    text: str


class Source(BaseModel):
    number: int
    paper: str
    section: str
    page: int


class Answer(BaseModel):
    text: str
    sources: list[Source]


@app.post("/questions")
def ask(question: Question) -> Answer:
    text, chunks = answer(question.text)
    sources = [
        Source(number=number, paper=chunk.paper, section=chunk.section, page=chunk.page)
        for number, chunk in enumerate(chunks, start=1)
    ]
    return Answer(text=text, sources=sources)
