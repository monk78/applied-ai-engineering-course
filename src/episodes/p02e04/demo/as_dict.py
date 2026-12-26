from fastapi import FastAPI

from research_assistant.papers import papers

app = FastAPI()


@app.post("/papers")
def add_paper(paper: dict):
    papers[max(papers) + 1] = paper
    return paper
