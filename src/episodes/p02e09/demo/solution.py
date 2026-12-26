import asyncio
import time

from fastapi import FastAPI

app = FastAPI()


def count_words() -> int:
    time.sleep(1)  # an old library that can't await
    return 5210


@app.get("/words")
async def read_words():
    words, _ = await asyncio.gather(asyncio.to_thread(count_words), asyncio.sleep(1))
    return {"words": words}
