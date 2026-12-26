from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from research_assistant.models import Paper
from research_assistant.watch import watched_engine

with Session(watched_engine) as session:
    question = select(Paper).options(selectinload(Paper.chunks))
    for paper in session.scalars(question):
        print(paper.title, len(paper.chunks))
