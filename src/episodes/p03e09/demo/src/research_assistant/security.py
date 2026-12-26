from datetime import UTC, datetime, timedelta

import jwt
from pwdlib import PasswordHash

from research_assistant.settings import Settings

settings = Settings()
passwords = PasswordHash.recommended()
SECRET = settings.secret_key.get_secret_value()


def create_token(user_id: int) -> str:
    expires = datetime.now(UTC) + timedelta(minutes=settings.token_minutes)
    return jwt.encode({"sub": str(user_id), "exp": expires}, SECRET, algorithm="HS256")


def read_token(token: str) -> int:
    content = jwt.decode(token, SECRET, algorithms=["HS256"])
    return int(content["sub"])
