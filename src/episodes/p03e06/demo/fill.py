from sqlalchemy.orm import Session

from research_assistant.database import engine
from research_assistant.models import Base, Chunk, Paper

Base.metadata.drop_all(engine)
Base.metadata.create_all(engine)
with Session(engine) as session:
    for title, year in [("Adam", 2014), ("BERT", 2018), ("GPT-3", 2020), ("LoRA", 2021)]:
        text = f"{title} in one sentence."
        session.add(Paper(title=title, year=year, chunks=[Chunk(text=text)]))
    session.commit()
