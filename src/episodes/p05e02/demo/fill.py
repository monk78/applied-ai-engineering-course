import json
from pathlib import Path

from sqlalchemy import text
from sqlalchemy.orm import Session

from embed import embed
from models import Base, Paper, engine

with Session(engine) as session:
    session.execute(text("CREATE EXTENSION IF NOT EXISTS vector"))
    session.commit()

Base.metadata.create_all(engine)
papers = json.loads(Path("papers.json").read_text())
vectors = embed([f"{paper['title']}: {paper['summary']}" for paper in papers])

with Session(engine) as session:
    for paper, vector in zip(papers, vectors, strict=True):
        session.add(Paper(**paper, embedding=vector))
    session.commit()
print(f"{len(papers)} papers saved")
