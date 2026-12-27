from pathlib import Path

from sqlalchemy.orm import Session

import assistant.create_tables  # noqa: F401
from assistant.ingest import ingest
from assistant.models import engine

with Session(engine) as session:
    for paper in sorted(Path("papers").glob("*.pdf")):
        ingest(session, paper.stem)
    session.commit()
