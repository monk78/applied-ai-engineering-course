from collections.abc import AsyncIterable
from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.sse import EventSourceResponse, ServerSentEvent
from openai import APIError

from llm import client
from settings import settings

app = FastAPI()
PAPER = Path("paper.txt").read_text()
RULES = f"Answer in one or two sentences. Use only this text:\n\n{PAPER}"


@app.get("/")
def page() -> FileResponse:
    return FileResponse("index.html")


@app.get("/ask", response_class=EventSourceResponse)
async def ask(question: str) -> AsyncIterable[ServerSentEvent]:
    try:
        stream = await client.chat.completions.create(
            model=settings.llm_model,
            messages=[
                {"role": "system", "content": RULES},
                {"role": "user", "content": question},
            ],
            stream=True,
            stream_options={"include_usage": True},
        )
        async for chunk in stream:
            if chunk.usage:
                yield ServerSentEvent(event="usage", data=chunk.usage.completion_tokens)
            if chunk.choices and (text := chunk.choices[0].delta.content):
                yield ServerSentEvent(event="token", data=text)
        yield ServerSentEvent(event="done", data="")
    except APIError:
        yield ServerSentEvent(event="failed", data="The model stopped. Please try again.")
