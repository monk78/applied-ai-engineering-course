"""A practice provider. It speaks the usual interface, but only pretends to think."""

from fastapi import FastAPI, Request

app = FastAPI()


@app.post("/v1/chat/completions")
async def complete(request: Request) -> dict:
    body = await request.json()
    message = {"role": "assistant", "content": "A practice summary from the hosted model."}
    return {
        "id": "practice",
        "object": "chat.completion",
        "created": 0,
        "model": body["model"],
        "choices": [{"index": 0, "message": message, "finish_reason": "stop"}],
        "usage": {"prompt_tokens": 40, "completion_tokens": 8, "total_tokens": 48},
    }
