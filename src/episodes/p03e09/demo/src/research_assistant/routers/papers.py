from fastapi import APIRouter, HTTPException
from sqlalchemy import select

from research_assistant.database import SessionDep
from research_assistant.models import Paper
from research_assistant.schemas import NewPaper, PaperOut
from research_assistant.users import UserDep

router = APIRouter(prefix="/papers", tags=["papers"])


@router.get("", response_model=list[PaperOut])
async def list_papers(user: UserDep, session: SessionDep):
    return await session.scalars(select(Paper).where(Paper.owner_id == user.id))


@router.post("", response_model=PaperOut, status_code=201)
async def add_paper(new: NewPaper, user: UserDep, session: SessionDep):
    paper = Paper(**new.model_dump(), owner_id=user.id)
    session.add(paper)
    await session.commit()
    return paper


@router.get("/{paper_id}", response_model=PaperOut)
async def get_paper(paper_id: int, user: UserDep, session: SessionDep):
    paper = await session.get(Paper, paper_id)
    if paper is None or paper.owner_id != user.id:
        raise HTTPException(404, "No such paper")
    return paper
