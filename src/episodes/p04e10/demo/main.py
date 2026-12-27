from pathlib import Path
from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException

from choose import get_llm
from llm import LLM, Answer, LLMError

app = FastAPI()
PAPER = Path("paper.txt").read_text()


@app.get("/summary")
def summary(llm: Annotated[LLM, Depends(get_llm)]) -> Answer:
    try:
        return llm.answer("Summarise this paper in one short sentence.", PAPER)
    except LLMError:
        raise HTTPException(503, "The model is not available, please try again later")
