from fastapi import APIRouter, FastAPI

router = APIRouter(prefix="/papers")


@router.get("/papers")
def list_papers():
    return ["Adam", "BERT"]


app = FastAPI()
app.include_router(router)
