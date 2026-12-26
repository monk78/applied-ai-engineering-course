from typing import Annotated

from fastapi import FastAPI, Query

from research_assistant.papers import papers

app = FastAPI()


@app.get("/papers")
def list_papers(title: Annotated[str | None, Query(min_length=2)] = None):
    found = list(papers.values())
    if title is not None:
        found = [p for p in found if title.lower() in p["title"].lower()]
    return found
