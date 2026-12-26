from research_assistant.database import engine
from research_assistant.models import Base

Base.metadata.create_all(engine)
print("Tables:", ", ".join(Base.metadata.tables))
