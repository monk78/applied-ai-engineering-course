from contextlib import asynccontextmanager
from typing import Annotated

from fastapi import Depends, FastAPI, Request

from research_assistant.library import Library


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.library = Library("library.json")
    print("The library is open")
    yield
    print("The library is closed")


app = FastAPI(title="Research Assistant", lifespan=lifespan)


def get_library(request: Request) -> Library:
    return request.app.state.library


LibraryDep = Annotated[Library, Depends(get_library)]


@app.get("/papers")
def list_papers(library: LibraryDep):
    return library.all()


@app.get("/papers/count")
def count_papers(library: LibraryDep):
    return len(library.all())
