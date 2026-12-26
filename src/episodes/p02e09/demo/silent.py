from fastapi import BackgroundTasks, FastAPI

app = FastAPI()


def summarise(paper_id: int) -> None:
    raise RuntimeError("The model is not available")


@app.post("/papers/{paper_id}/summary", status_code=202)
def request_summary(paper_id: int, tasks: BackgroundTasks):
    tasks.add_task(summarise, paper_id)
    return {"status": "working"}
