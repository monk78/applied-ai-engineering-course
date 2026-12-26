from fastapi import FastAPI

from research_assistant.papers import papers

app = FastAPI()


@app.get("/papers/{paper_id}")
def get_paper(paper_id: int):
    if paper_id not in papers:
        return {"error": "not found"}
    return papers[paper_id]
