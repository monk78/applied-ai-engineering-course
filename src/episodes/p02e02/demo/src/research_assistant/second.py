from fastapi import FastAPI

app = FastAPI(title="Research Assistant")

papers = [
    {"title": "Adam", "pages": 15},
    {"title": "BERT", "pages": 16},
]


@app.get("/")
def read_root():
    return {"message": "The assistant is running"}


@app.get("/papers")
def list_papers():
    return papers
