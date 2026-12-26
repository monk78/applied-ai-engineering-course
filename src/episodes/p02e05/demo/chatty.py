from fastapi import FastAPI, HTTPException

app = FastAPI()


@app.get("/papers")
def list_papers():
    try:
        return open("/srv/assistant/secret/papers.json").read()
    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))
