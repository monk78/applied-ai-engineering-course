from sqlalchemy.schema import CreateTable

from research_assistant.database import engine
from research_assistant.models import Chunk, Paper

for model in (Paper, Chunk):
    print(CreateTable(model.__table__).compile(engine))
