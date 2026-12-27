from time import monotonic

from sqlalchemy import select
from sqlalchemy.orm import Session

from assistant.llm import embed
from assistant.models import Chunk, engine

with Session(engine) as session:
    texts = list(session.scalars(select(Chunk.text).limit(64)))

start = monotonic()
for text in texts:
    embed([text])
print(f"one by one   {len(texts)} calls  {monotonic() - start:5.1f} s")

start = monotonic()
embed(texts)
print(f"one batch    1 call    {monotonic() - start:5.1f} s")
