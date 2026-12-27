import sys
from dataclasses import dataclass
from datetime import UTC, datetime, timedelta

import jwt

from assistant.settings import settings

SECRET = settings.secret_key.get_secret_value()


@dataclass(frozen=True)
class Person:
    name: str
    teams: list[str]


def create_token(person: Person) -> str:
    content = {
        "sub": person.name,
        "teams": person.teams,
        "exp": datetime.now(UTC) + timedelta(hours=8),
    }
    return jwt.encode(content, SECRET, algorithm="HS256")


def read_token(token: str) -> Person:
    content = jwt.decode(token, SECRET, algorithms=["HS256"], options={"require": ["exp"]})
    return Person(content["sub"], content["teams"])


if __name__ == "__main__":  # only for development: the company's sign-in does this
    name, *teams = sys.argv[1:]
    print(create_token(Person(name, teams)))
