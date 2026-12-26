import logging

from alembic import context

from research_assistant.database import engine
from research_assistant.models import Base

logging.basicConfig(format="%(message)s")
for name in ("alembic.runtime.migration", "alembic.autogenerate"):
    logging.getLogger(name).setLevel("INFO")

with engine.connect() as connection:
    context.configure(connection=connection, target_metadata=Base.metadata)

    with context.begin_transaction():
        context.run_migrations()
