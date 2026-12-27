import pytest
from conftest import JONAS, MARIA
from sqlalchemy import delete, select
from sqlalchemy.exc import ProgrammingError
from sqlalchemy.orm import Session

from assistant.database import engine, session_for
from assistant.models import Audit, Paper


def names(session: Session) -> list[str]:
    return list(session.scalars(select(Paper.name).order_by(Paper.name)))


def test_everybody_sees_only_their_teams(two_papers):
    with session_for(JONAS) as session:
        assert names(session) == ["nap"]
    with session_for(MARIA) as session:
        assert names(session) == ["nap", "raises"]


def test_without_a_person_there_is_nothing(two_papers):
    with Session(engine) as session:
        assert names(session) == []


def test_nobody_saves_a_paper_for_another_team():
    with pytest.raises(ProgrammingError, match="security"), session_for(JONAS) as session:
        session.add(Paper(name="secret", team="test-management"))


def test_the_audit_log_cannot_be_deleted():
    with pytest.raises(ProgrammingError, match="denied"), session_for(MARIA) as session:
        session.execute(delete(Audit))
