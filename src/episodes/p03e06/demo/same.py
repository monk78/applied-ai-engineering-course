from sqlalchemy.orm import Session

from research_assistant.models import Paper
from research_assistant.watch import watched_engine

with Session(watched_engine) as session:
    first = session.get(Paper, 1)
    second = session.get(Paper, 1)
    print(first is second)
