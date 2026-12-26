from fastapi import APIRouter, HTTPException
from sqlalchemy.exc import IntegrityError

from research_assistant.database import SessionDep
from research_assistant.models import Paper
from research_assistant.repository import PaperRepository
from research_assistant.schemas import NewPaper, PaperOut

router = APIRouter(prefix="/papers", tags=["papers"])


@router.get("", response_model=list[PaperOut])
async def list_papers(session: SessionDep):
    return await PaperRepository(session).newest()


@router.post("", response_model=PaperOut, status_code=201)
async def add_paper(new: NewPaper, session: SessionDep):
    paper = Paper(**new.model_dump())
    try:
        await PaperRepository(session).add(paper)
    except IntegrityError:
        raise HTTPException(status_code=409, detail=f"{new.title} is already here")
    await session.commit()
    return paper
