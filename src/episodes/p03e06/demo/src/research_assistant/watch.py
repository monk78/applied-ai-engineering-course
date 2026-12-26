"""An engine that prints every query, to see what SQLAlchemy really does."""

from sqlalchemy import event

from research_assistant.database import engine as watched_engine


@event.listens_for(watched_engine, "before_cursor_execute")
def show(connection, cursor, statement, parameters, context, executemany):
    words = " ".join(statement.split())
    print("  SQL:", words if len(words) < 74 else words[:70] + " ...")


@event.listens_for(watched_engine, "commit")
def show_commit(connection):
    print("  SQL: COMMIT")
