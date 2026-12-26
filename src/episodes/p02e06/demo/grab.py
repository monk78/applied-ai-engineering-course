from fastapi import FastAPI

from research_assistant.library import Library

library = Library("library.json")
app = FastAPI()


@app.get("/papers")
def list_papers():
    return library.all()


@app.get("/papers/count")
def count_papers():
    return len(library.all())
