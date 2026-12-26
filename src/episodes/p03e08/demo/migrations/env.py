import logging

from alembic import context
from sqlalchemy import create_engine

from research_assistant.models import Base
from research_assistant.settings import Settings

logging.basicConfig(format="%(message)s")
logging.getLogger("alembic.runtime.migration").setLevel("INFO")

with create_engine(Settings().database_url).connect() as connection:
    context.configure(connection=connection, target_metadata=Base.metadata)

    with context.begin_transaction():
        context.run_migrations()
