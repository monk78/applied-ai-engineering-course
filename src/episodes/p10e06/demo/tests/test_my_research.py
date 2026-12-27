from conftest import JONAS, MARIA
from sqlalchemy import delete

from assistant.database import session_for
from assistant.models import Research


def test_research_is_private():
    with session_for(JONAS) as session:
        session.add(Research(id="test", person="Jonas", question="Why do I sleep badly?"))
    with session_for(MARIA) as session:
        assert session.get(Research, "test") is None
    with session_for(JONAS) as session:
        assert session.get(Research, "test").question == "Why do I sleep badly?"
        session.execute(delete(Research).where(Research.id == "test"))
