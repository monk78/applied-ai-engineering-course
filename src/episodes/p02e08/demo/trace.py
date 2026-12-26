from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException, Request

app = FastAPI()


@app.middleware("http")
async def first(request: Request, call_next):
    print("  first: in")
    response = await call_next(request)
    print("  first: out", response.status_code)
    return response


@app.middleware("http")
async def second(request: Request, call_next):
    print("second: in")
    response = await call_next(request)
    print("second: out", response.status_code)
    return response


def get_library():
    print("    dependency")
    return ["Adam", "BERT"]


@app.get("/papers/{number}")
def read_paper(number: int, library: Annotated[list, Depends(get_library)]):
    print("      endpoint")
    if number >= len(library):
        raise HTTPException(status_code=404)
    return library[number]
