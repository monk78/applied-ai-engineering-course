from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy import select

from research_assistant.database import SessionDep
from research_assistant.models import User
from research_assistant.schemas import NewUser
from research_assistant.security import create_token, passwords

router = APIRouter(tags=["accounts"])
NOBODY = passwords.hash("nobody has this password")


@router.post("/users", status_code=201)
async def register(new: NewUser, session: SessionDep):
    user = User(email=new.email, password_hash=passwords.hash(new.password))
    session.add(user)
    await session.commit()
    return {"id": user.id, "email": user.email}


@router.post("/token")
async def sign_in(
    form: Annotated[OAuth2PasswordRequestForm, Depends()], session: SessionDep
):
    user = await session.scalar(select(User).where(User.email == form.username))
    correct = passwords.verify(form.password, user.password_hash if user else NOBODY)
    if user is None or not correct:
        raise HTTPException(401, "Wrong email or password")
    return {"access_token": create_token(user.id), "token_type": "bearer"}
