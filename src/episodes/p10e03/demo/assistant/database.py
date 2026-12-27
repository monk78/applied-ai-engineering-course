from collections.abc import Iterator
from contextlib import contextmanager

from sqlalchemy import create_engine, func, select
from sqlalchemy.orm import Session

from assistant.security import Person
from assistant.settings import settings

engine = create_engine(settings.database_url.get_secret_value(), pool_pre_ping=True)


@contextmanager
def session_for(person: Person) -> Iterator[Session]:
    """A session that sees only what this person may see."""
    with Session(engine, expire_on_commit=False) as session, session.begin():
        teams = ",".join(person.teams)
        session.execute(select(func.set_config("app.teams", teams, True)))
        session.execute(select(func.set_config("app.person", person.name, True)))
        yield session
