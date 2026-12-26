from sqlalchemy.orm import Session

from research_assistant.models import Paper
from research_assistant.watch import watched_engine

with Session(watched_engine) as session:
    session.add(Paper(title="T5", year=2019))
    print("Saved!")
