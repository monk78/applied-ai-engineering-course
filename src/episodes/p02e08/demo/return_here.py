from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

app = FastAPI()


@app.middleware("http")
async def check_key(request: Request, call_next):
    if "x-api-key" not in request.headers:
        return JSONResponse(status_code=401, content={"detail": "Please send a key"})
    return await call_next(request)


@app.get("/papers")
def list_papers():
    return ["Adam", "BERT"]
