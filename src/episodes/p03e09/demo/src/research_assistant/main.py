from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI

from research_assistant.database import engine
from research_assistant.routers import accounts, papers


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    yield
    await engine.dispose()


app = FastAPI(title="Research Assistant", lifespan=lifespan)
app.include_router(papers.router)
app.include_router(accounts.router)
