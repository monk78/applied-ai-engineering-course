import time
import uuid

from fastapi import FastAPI, Request

app = FastAPI(title="Research Assistant")


@app.middleware("http")
async def add_request_id(request: Request, call_next):
    request.state.id = uuid.uuid4().hex[:8]
    response = await call_next(request)
    response.headers["X-Request-ID"] = request.state.id
    return response


@app.middleware("http")
async def log_time(request: Request, call_next):
    request_id = request.state.id
    start = time.perf_counter()
    response = await call_next(request)
    ms = (time.perf_counter() - start) * 1000
    print(f"{request_id} {request.url.path} {response.status_code} {ms:.0f} ms")
    return response


@app.get("/papers")
def list_papers():
    time.sleep(0.1)  # a slow database
    return ["Adam", "BERT"]
