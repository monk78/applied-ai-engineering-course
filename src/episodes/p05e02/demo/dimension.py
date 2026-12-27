from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from models import Paper, engine

with Session(engine) as session:
    session.add(Paper(title="Test", summary="A test", embedding=[0.1, 0.2, 0.3]))
    try:
        session.commit()
    except SQLAlchemyError as error:
        print(error.orig)
