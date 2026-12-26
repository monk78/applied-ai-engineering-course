from typing import Annotated

from fastapi import Depends, FastAPI

app = FastAPI()


def get_connection():
    print("connected")
    yield "connection"
    print("disconnected")


@app.get("/papers")
def list_papers(connection: Annotated[str, Depends(get_connection)]):
    return 15 / 0
