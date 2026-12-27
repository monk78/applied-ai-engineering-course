"""A pretend model provider that fails on demand, so that we can practise."""

import asyncio
from collections import Counter

from fastapi import FastAPI, HTTPException, Request

app = FastAPI()
calls = Counter()
papers = {}


@app.post("/v1/chat/completions")
async def complete(request: Request) -> dict:
    body = await request.json()
    kind = body["messages"][-1]["content"]
    calls[kind] += 1
    if kind == "busy" and calls[kind] % 3 != 0:
        raise HTTPException(429, "Too many requests", {"Retry-After": "2"})
    if kind == "crash" and calls[kind] % 4 != 0:
        raise HTTPException(503, "Try again later")
    if kind == "secret":
        raise HTTPException(401, "Wrong API key")
    if kind == "slow":
        await asyncio.sleep(60)
    message = {"role": "assistant", "content": "Hello!"}
    choice = {"index": 0, "message": message, "finish_reason": "stop"}
    return {"id": "1", "object": "chat.completion", "created": 0, "model": "demo", "choices": [choice]}


@app.post("/papers")
async def save_paper(request: Request) -> dict:
    """Saves at once, but the first answer takes too long."""
    title = (await request.json())["title"]
    key = request.headers.get("Idempotency-Key", str(len(papers)))
    known = key in papers
    papers[key] = title
    calls["papers"] += 1
    if calls["papers"] == 1:
        await asyncio.sleep(60)
    return {"known": known}


@app.get("/papers")
def list_papers() -> list[str]:
    return list(papers.values())
