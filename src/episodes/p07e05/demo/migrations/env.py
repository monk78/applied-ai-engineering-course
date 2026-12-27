import logging

from alembic import context

from assistant.models import Base, engine

logging.basicConfig(format="%(message)s")
logging.getLogger("alembic.runtime.migration").setLevel("INFO")

with engine.connect() as connection:
    context.configure(connection=connection, target_metadata=Base.metadata)
    with context.begin_transaction():
        context.run_migrations()
