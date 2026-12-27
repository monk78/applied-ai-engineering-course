import json
import uuid
from collections.abc import AsyncIterator, Iterator
from contextlib import asynccontextmanager
from pathlib import Path
from threading import BoundedSemaphore
from typing import Annotated

from fastapi import Depends, FastAPI, Form, HTTPException, UploadFile
from fastapi.responses import StreamingResponse
from fastapi.security import HTTPBearer
from langgraph.types import Command
from pydantic import BaseModel, Field

from assistant.database import session_for
from assistant.memory import open_graph
from assistant.models import Job, Research
from assistant.search import hybrid
from assistant.security import Person, read_token


@asynccontextmanager
async def lifespan(app: FastAPI):
    with open_graph() as app.state.graph:
        yield


app = FastAPI(title="Research Assistant", lifespan=lifespan)


def current_person(login: Annotated[object, Depends(HTTPBearer())]) -> Person:
    try:
        return read_token(login.credentials)
    except Exception as error:
        raise HTTPException(401, "Please sign in again") from error


Me = Annotated[Person, Depends(current_person)]


class JobStatus(BaseModel):
    id: int
    status: str
    error: str | None = None


class NewResearch(BaseModel):
    question: str = Field(min_length=5, max_length=500)


class Plan(BaseModel):
    plan: list[str] = Field(max_length=3)


class ResearchStatus(BaseModel):
    id: str
    question: str
    plan: list[str]
    report: str | None = None


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/papers", status_code=202)
def upload(me: Me, file: UploadFile, team: Annotated[str, Form()]) -> JobStatus:
    name = Path(file.filename or "").stem
    if not name.replace("-", "").isalnum():
        raise HTTPException(422, "Please use only letters, digits and hyphens")
    if team not in me.teams:
        raise HTTPException(403, "This isn't one of your teams")
    folder = Path("papers") / team
    folder.mkdir(parents=True, exist_ok=True)
    (folder / f"{name}.pdf").write_bytes(file.file.read())
    with session_for(me) as session:
        job = Job(paper=name, team=team)
        session.add(job)
        session.flush()
        return JobStatus(id=job.id, status=job.status)


@app.get("/jobs/{job_id}")
def job_status(me: Me, job_id: int) -> JobStatus:
    with session_for(me) as session:
        job = session.get(Job, job_id)
        if job is None or job.team not in me.teams:
            raise HTTPException(404, "No such job")
        return JobStatus(id=job.id, status=job.status, error=job.error)


places = BoundedSemaphore(20)


async def one_place() -> AsyncIterator[None]:
    if not places.acquire(blocking=False):
        raise HTTPException(503, "Too many people at once. Please try again in a moment.")
    try:
        yield
    finally:
        places.release()


@app.get("/search", dependencies=[Depends(one_place)])
def search(me: Me, q: str) -> list[dict[str, str | int]]:
    with session_for(me) as session:
        found = hybrid(session, q)
        return [{"paper": c.paper.name, "page": c.page, "text": c.text} for c in found]


def thread(me: Person, research_id: str) -> dict:
    return {"configurable": {"thread_id": research_id, "person": me}}


def my_research(me: Person, research_id: str) -> Research:
    with session_for(me) as session:
        research = session.get(Research, research_id)
    if research is None:
        raise HTTPException(404, "No such research")
    return research


@app.post("/research", status_code=201)
def start(me: Me, new: NewResearch) -> ResearchStatus:
    research = Research(id=uuid.uuid4().hex[:8], person=me.name, question=new.question)
    with session_for(me) as session:
        session.add(research)
    result = app.state.graph.invoke({"question": new.question}, thread(me, research.id))
    return ResearchStatus(id=research.id, question=new.question, plan=result["plan"])


@app.post("/research/{research_id}/approve")
def approve(me: Me, research_id: str, plan: Plan) -> StreamingResponse:
    research = my_research(me, research_id)
    if research.report:
        raise HTTPException(409, "This research is already done")
    return StreamingResponse(run(me, research_id, plan.plan), media_type="application/x-ndjson")


def run(me: Person, research_id: str, plan: list[str]) -> Iterator[str]:
    steps = app.state.graph.stream(
        Command(resume=plan), thread(me, research_id), stream_mode="updates"
    )
    for step in steps:
        for name, update in step.items():
            yield json.dumps({"step": name} | (update or {})) + "\n"
            if report := (update or {}).get("report"):
                with session_for(me) as session:
                    session.get(Research, research_id).report = report


@app.get("/research/{research_id}")
def read(me: Me, research_id: str) -> ResearchStatus:
    research = my_research(me, research_id)
    state = app.state.graph.get_state(thread(me, research_id)).values
    return ResearchStatus(
        id=research.id, question=research.question, plan=state["plan"], report=research.report
    )
