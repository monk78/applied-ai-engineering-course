import hashlib
import hmac
import time
from typing import Annotated

from fastapi import BackgroundTasks, FastAPI, Header, HTTPException, Request
from sync import sync

SECRET = b"only-for-development"
app = FastAPI()


@app.post("/webhook", status_code=202)
async def webhook(
    request: Request,
    later: BackgroundTasks,
    x_time: Annotated[str, Header()],
    x_signature: Annotated[str, Header()],
) -> None:
    body = await request.body()
    expected = hmac.new(SECRET, x_time.encode() + b"." + body, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected, x_signature):
        raise HTTPException(401, "Wrong signature")
    if abs(time.time() - int(x_time)) > 300:
        raise HTTPException(401, "Too old")
    print("webhook: something has changed", flush=True)
    later.add_task(sync)
