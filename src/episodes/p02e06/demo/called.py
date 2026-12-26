from typing import Annotated

from fastapi import Depends, FastAPI

from research_assistant.library import Library

app = FastAPI()


def get_library() -> Library:
    return Library("library.json")


@app.get("/papers")
def list_papers(library: Annotated[Library, Depends(get_library())]):
    return library.all()
