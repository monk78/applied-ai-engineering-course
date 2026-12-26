from fastapi import FastAPI

from research_assistant.papers import papers

app = FastAPI()


@app.get("/papers/{paper_id}")
def get_paper(paper_id: int):
    return papers[paper_id]
