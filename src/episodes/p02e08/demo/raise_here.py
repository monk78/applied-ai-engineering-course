from fastapi import FastAPI, HTTPException, Request

app = FastAPI()


@app.middleware("http")
async def check_key(request: Request, call_next):
    if "x-api-key" not in request.headers:
        raise HTTPException(status_code=401, detail="Please send a key")
    return await call_next(request)


@app.get("/papers")
def list_papers():
    return ["Adam", "BERT"]
