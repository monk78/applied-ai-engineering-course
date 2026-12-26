from fastapi import FastAPI

from research_assistant.routers import health, papers

app = FastAPI(title="Research Assistant")
app.include_router(papers.router)
app.include_router(health.router)
