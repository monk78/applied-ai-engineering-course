from pathlib import Path

from sqlalchemy import text
from sqlalchemy.orm import Session

from models import Base, Job, engine

with Session(engine) as session:
    session.execute(text("CREATE EXTENSION IF NOT EXISTS vector"))
    session.commit()
    Base.metadata.create_all(engine)
    files = sorted(Path("papers").glob("*.pdf"))
    session.add_all(Job(paper=file.stem) for file in files)
    session.commit()
    print(f"{len(files)} jobs in the queue")
