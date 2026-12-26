import asyncio
import time

from fastapi import FastAPI

app = FastAPI()


@app.get("/async")
async def waits_politely():
    await asyncio.sleep(1)
    return "done"


@app.get("/thread")
def waits_in_a_thread():
    time.sleep(1)
    return "done"


@app.get("/blocked")
async def blocks_everybody():
    time.sleep(1)
    return "done"
