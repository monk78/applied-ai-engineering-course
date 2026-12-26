from fastapi import FastAPI

from research_assistant.schemas import Paper

app = FastAPI()


@app.get("/papers/latest", response_model=Paper)
def latest_paper():
    return {"id": 3, "title": "LoRA"}
