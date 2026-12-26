import time
from typing import Annotated

from fastapi import Depends, FastAPI

app = FastAPI()


def get_model() -> dict:
    time.sleep(2)  # load a large file
    return {"name": "summary model"}


@app.get("/model")
def show_model(model: Annotated[dict, Depends(get_model)]):
    return model
