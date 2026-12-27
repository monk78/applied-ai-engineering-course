"""The document store of Halden Biolabs. In real life, we only see its API."""

import hashlib
import hmac
import json
import time

import httpx
from fastapi import BackgroundTasks, FastAPI
from pydantic import BaseModel

SECRET = b"only-for-development"
app = FastAPI()
version = 0
documents: dict[str, dict] = {}


class Document(BaseModel):
    text: str
    teams: list[str]


def tell_others() -> None:
    body = json.dumps({"event": "documents changed"}).encode()
    now = str(int(time.time()))
    signature = hmac.new(SECRET, now.encode() + b"." + body, hashlib.sha256).hexdigest()
    try:
        httpx.post("http://localhost:8000/webhook", content=body, headers={"X-Time": now, "X-Signature": signature})
    except httpx.ConnectError:
        print("nobody is listening")


def save(id: str, change: dict) -> None:
    global version
    version += 1
    documents[id] = {"id": id, "version": version, **change}


@app.put("/documents/{id}", status_code=204)
def put(id: str, document: Document, later: BackgroundTasks) -> None:
    save(id, {"deleted": False, **document.model_dump()})
    later.add_task(tell_others)


@app.delete("/documents/{id}", status_code=204)
def delete(id: str, later: BackgroundTasks) -> None:
    save(id, {"deleted": True})
    later.add_task(tell_others)


@app.get("/changes")
def changes(after: int = 0, limit: int = 3) -> dict:
    newer = sorted((d for d in documents.values() if d["version"] > after), key=lambda d: d["version"])
    page = newer[:limit]
    return {"changes": page, "cursor": page[-1]["version"] if page else after}


for name, teams in {"nap": "sleep-lab", "coffee": "sleep-lab", "light": "sleep-lab", "handbook": "everybody"}.items():
    save(name, {"deleted": False, "text": f"The text about {name}", "teams": [teams]})
