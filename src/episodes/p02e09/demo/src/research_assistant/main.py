import time

from fastapi import BackgroundTasks, FastAPI

app = FastAPI(title="Research Assistant")

jobs: dict[int, str] = {}


def summarise(paper_id: int) -> None:
    print("working on paper", paper_id)
    time.sleep(3)  # read the paper, ask the model
    jobs[paper_id] = "finished"
    print("finished paper", paper_id)


@app.post("/papers/{paper_id}/summary", status_code=202)
def request_summary(paper_id: int, tasks: BackgroundTasks):
    jobs[paper_id] = "working"
    tasks.add_task(summarise, paper_id)
    return {"status": "working"}


@app.get("/papers/{paper_id}/summary")
def summary_status(paper_id: int):
    return {"status": jobs.get(paper_id, "unknown")}
