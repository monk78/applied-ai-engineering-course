from fastapi import FastAPI, Request

app = FastAPI()


@app.middleware("http")
async def watch(request: Request, call_next):
    print("before", request.url.path)
    response = await call_next(request)
    print("after", response.status_code)
    return response


@app.get("/papers")
def list_papers():
    print("    working")
    return ["Adam", "BERT"]
