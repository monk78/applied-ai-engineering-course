import asyncio

from fastapi import FastAPI

app = FastAPI()


async def load_title():
    await asyncio.sleep(0.1)
    return "Adam"


@app.get("/title")
async def read_title():
    title = load_title()
    return {"title": title}
