from pathlib import Path

from fastapi import Request
from fastapi.responses import JSONResponse

from research_assistant.main import app


@app.middleware("http")
async def maintenance(request: Request, call_next):
    if Path("maintenance").exists() and request.url.path != "/health":
        return JSONResponse(
            status_code=503,
            content={"detail": "Back in a few minutes"},
            headers={"Retry-After": "300"},
        )
    return await call_next(request)


@app.get("/health")
def health():
    return {"status": "ok"}
