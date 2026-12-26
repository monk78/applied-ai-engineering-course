from sqlalchemy.orm import Session

from research_assistant.database import engine
from research_assistant.models import Paper

with Session(engine) as session:
    session.add_all([Paper(title="Adam", year=2014), Paper(title="BERT", year=2018)])
    session.commit()
print("Two papers saved")
