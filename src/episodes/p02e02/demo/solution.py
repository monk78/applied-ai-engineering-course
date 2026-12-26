from fastapi import FastAPI

app = FastAPI()

papers = [
    {"title": "Adam", "pages": 15},
    {"title": "BERT", "pages": 16},
]


@app.get("/stats")
def read_stats():
    """How much there is to read."""
    return {
        "papers": len(papers),
        "pages": sum(paper["pages"] for paper in papers),
    }
