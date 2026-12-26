from typing import Annotated

from fastapi import Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from jwt import InvalidTokenError

from research_assistant.database import SessionDep
from research_assistant.models import User
from research_assistant.security import read_token

bearer = OAuth2PasswordBearer(tokenUrl="token")


async def get_user(
    session: SessionDep, token: Annotated[str, Depends(bearer)]
) -> User:
    try:
        user = await session.get(User, read_token(token))
    except InvalidTokenError:
        user = None
    if user is None:
        raise HTTPException(401, "Please sign in", {"WWW-Authenticate": "Bearer"})
    return user


UserDep = Annotated[User, Depends(get_user)]
