from sqlalchemy import select
from sqlalchemy.orm import Session

from research_assistant.models import Paper
from research_assistant.watch import watched_engine

with Session(watched_engine) as session:
    for paper in session.scalars(select(Paper)):
        print(paper.title, len(paper.chunks))
