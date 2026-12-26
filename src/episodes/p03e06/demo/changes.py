from sqlalchemy.orm import Session

from research_assistant.models import Paper
from research_assistant.watch import watched_engine

with Session(watched_engine) as session:
    paper = session.get(Paper, 1)
    print("Found", paper.title)

    paper.year = 2015
    print("Changed the year")

    session.add(Paper(title="CLIP", year=2021))
    print("Added CLIP")

    session.commit()
    print("Committed")
