from fastapi import APIRouter, FastAPI

router = APIRouter(prefix="/authors")


@router.get("")
def list_authors():
    return ["Kingma", "Devlin"]


app = FastAPI()
