from typing import Annotated

from fastapi import Depends, HTTPException

from research_assistant.main import LibraryDep, app


def get_paper(paper_id: int, library: LibraryDep) -> dict:
    paper = library.find(paper_id)
    if paper is None:
        raise HTTPException(status_code=404, detail=f"There is no paper {paper_id}")
    return paper


PaperDep = Annotated[dict, Depends(get_paper)]


@app.get("/papers/{paper_id}")
def read_paper(paper: PaperDep):
    return paper


@app.get("/papers/{paper_id}/title")
def read_title(paper: PaperDep):
    return paper["title"]
