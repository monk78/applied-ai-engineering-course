import sys

from sqlalchemy import select
from sqlalchemy.orm import Session

from embed import embed
from models import Paper, engine

query = embed([sys.argv[1]], kind="query")[0]
distance = Paper.embedding.cosine_distance(query)

with Session(engine) as session:
    rows = session.execute(select(Paper.title, distance).order_by(distance).limit(3))
    for title, value in rows:
        print(f"{1 - value:.2f}  {title}")
