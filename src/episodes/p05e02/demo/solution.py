from sqlalchemy import select
from sqlalchemy.orm import Session

from models import Paper, engine

with Session(engine) as session:
    mine = session.scalars(select(Paper).where(Paper.title == "LoRA")).one()
    others = (
        select(Paper.title)
        .where(Paper.id != mine.id)
        .order_by(Paper.embedding.cosine_distance(mine.embedding))
        .limit(3)
    )
    print(session.scalars(others).all())
