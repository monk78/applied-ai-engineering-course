from fastapi import FastAPI

app = FastAPI()


@app.get("/pages")
def total_pages():
    return 15 / 0
