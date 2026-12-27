from pathlib import Path

from sqlalchemy.orm import Session

from assistant.database import engine
from assistant.models import Job

with Session(engine) as session, session.begin():
    for file in sorted(Path("papers").glob("*/*.pdf")):
        session.add(Job(paper=file.stem, team=file.parent.name))
