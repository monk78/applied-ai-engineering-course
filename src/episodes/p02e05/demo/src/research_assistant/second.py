from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

from research_assistant.library import PaperNotFound, find
from research_assistant.papers import papers
from research_assistant.schemas import Paper

app = FastAPI(title="Research Assistant")


@app.exception_handler(PaperNotFound)
def paper_not_found(request: Request, error: PaperNotFound):
    return JSONResponse(
        status_code=404,
        content={"detail": f"There is no paper {error.paper_id}", "code": "paper_not_found"},
    )


@app.get("/papers/{paper_id}", response_model=Paper)
def get_paper(paper_id: int):
    return find(paper_id)


@app.delete("/papers/{paper_id}", status_code=204)
def delete_paper(paper_id: int):
    find(paper_id)
    del papers[paper_id]
