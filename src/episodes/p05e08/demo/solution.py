from pathlib import Path

from fastapi import FastAPI, HTTPException, UploadFile
from pydantic import BaseModel
from sqlalchemy.orm import Session

from models import Job, engine

app = FastAPI()


class JobStatus(BaseModel):
    id: int
    status: str
    error: str | None = None


@app.post("/papers", status_code=202)
def upload(file: UploadFile) -> JobStatus:
    name = Path(file.filename or "").stem
    if not name.replace("-", "").isalnum():
        raise HTTPException(422, "Please use only letters, digits and hyphens")
    Path(f"papers/{name}.pdf").write_bytes(file.file.read())
    with Session(engine) as session:
        job = Job(paper=name)
        session.add(job)
        session.commit()
        return JobStatus(id=job.id, status=job.status)


@app.get("/jobs/{job_id}")
def job_status(job_id: int) -> JobStatus:
    with Session(engine) as session:
        job = session.get(Job, job_id)
        if job is None:
            raise HTTPException(404, "There is no such job")
        return JobStatus(id=job.id, status=job.status, error=job.error)
