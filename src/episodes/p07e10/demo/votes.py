from sqlalchemy import select
from sqlalchemy.orm import Session

from assistant.models import Vote, engine

with Session(engine) as session:
    votes = session.scalars(select(Vote)).all()

for version in sorted({vote.version for vote in votes}):
    good = [vote.good for vote in votes if vote.version == version]
    print(f"version {version}: {len(good)} votes, {round(100 * sum(good) / len(good))} percent good")

print("\nthumbs down:")
for vote in votes:
    if not vote.good:
        print(f"  {vote.question}\n    {vote.answer}")
