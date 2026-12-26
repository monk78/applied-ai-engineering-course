from sqlalchemy.orm import Session

from research_assistant.database import engine
from research_assistant.models import Paper

with Session(engine) as session:
    paper = session.get(Paper, 1)

print(paper.title)
print(paper.chunks)
