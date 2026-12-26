from fastapi import FastAPI

app = FastAPI()


@app.get("/papers")
def list_papers():
    papers = [{"title": "Adam", "pages": 15}]
