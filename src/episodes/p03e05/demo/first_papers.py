from sqlalchemy import select
from sqlalchemy.orm import Session

from research_assistant.database import engine
from research_assistant.models import Chunk, Paper

with Session(engine) as session:
    bert = Paper(title="BERT", year=2018, pages=16)
    bert.chunks.append(Chunk(text="BERT reads in both directions."))
    session.add_all([bert, Paper(title="Adam", year=2014)])
    session.commit()

    question = select(Paper).where(Paper.year >= 2018)
    print(question)
    for paper in session.scalars(question):
        print(paper.id, paper.title, paper.chunks[0].text)
