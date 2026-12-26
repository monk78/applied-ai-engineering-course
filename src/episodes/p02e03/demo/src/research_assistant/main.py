from fastapi import FastAPI

from research_assistant.papers import papers

app = FastAPI(title="Research Assistant")


@app.get("/papers/{paper_id}")
def get_paper(paper_id: int):
    return papers[paper_id]
