import pytest
from sqlalchemy import delete

from assistant.database import session_for
from assistant.models import Paper
from assistant.security import Person

JONAS = Person("Jonas", ["test-sleep"])
MARIA = Person("Maria", ["test-sleep", "test-management"])


@pytest.fixture
def two_papers():
    with session_for(MARIA) as session:
        session.execute(delete(Paper))
        session.add(Paper(name="nap", team="test-sleep"))
        session.add(Paper(name="raises", team="test-management"))
    yield
    with session_for(MARIA) as session:
        session.execute(delete(Paper))
