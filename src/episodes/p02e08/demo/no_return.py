from fastapi import FastAPI, Request

app = FastAPI()


@app.middleware("http")
async def watch(request: Request, call_next):
    response = await call_next(request)
    print("after", response.status_code)


@app.get("/papers")
def list_papers():
    return ["Adam", "BERT"]
