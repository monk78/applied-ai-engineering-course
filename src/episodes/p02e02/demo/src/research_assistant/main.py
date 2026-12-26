from fastapi import FastAPI

app = FastAPI(title="Research Assistant")


@app.get("/")
def read_root():
    return {"message": "The assistant is running"}
