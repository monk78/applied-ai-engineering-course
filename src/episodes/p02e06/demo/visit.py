from typing import Annotated

from fastapi import Depends, FastAPI

app = FastAPI()


def open_log():
    file = open("visits.txt", "a", encoding="utf-8")
    print("opened")
    try:
        yield file
    finally:
        file.close()
        print("closed")


@app.get("/")
def visit(log: Annotated[object, Depends(open_log)]):
    print("working")
    return {"message": "Welcome"}
