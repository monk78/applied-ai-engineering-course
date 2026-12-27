import asyncio

from fastapi import FastAPI

app = FastAPI()
slots = asyncio.Semaphore(3)  # new in 1.5: at most 3 questions at once


async def ask_model(question: str) -> str:
    await asyncio.sleep(0.05)
    if len(question) > 200:
        raise ValueError("the question is too long")
    return "A nap of 20 minutes helped the memory. [1]"


@app.get("/ask")
async def ask(question: str) -> str:
    await slots.acquire()
    answer = await ask_model(question)
    slots.release()
    return answer
