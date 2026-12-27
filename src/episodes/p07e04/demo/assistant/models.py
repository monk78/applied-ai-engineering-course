from datetime import datetime

from pgvector.sqlalchemy import Vector
from sqlalchemy import DateTime, create_engine, event
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

from assistant.secret_store import read_secret
from assistant.settings import settings

engine = create_engine(settings.database_url, pool_pre_ping=True)


@event.listens_for(engine, "do_connect")
def add_password(dialect, record, args, kwargs):
    kwargs["password"] = read_secret("assistant")["db_password"]


class Base(DeclarativeBase):
    pass


class Chunk(Base):
    __tablename__ = "chunks"

    id: Mapped[int] = mapped_column(primary_key=True)
    paper: Mapped[str]
    section: Mapped[str]
    page: Mapped[int]
    text: Mapped[str]
    embedding: Mapped[list[float]] = mapped_column(Vector(768))


class Job(Base):
    __tablename__ = "jobs"

    id: Mapped[int] = mapped_column(primary_key=True)
    paper: Mapped[str]
    status: Mapped[str] = mapped_column(default="queued")
    attempts: Mapped[int] = mapped_column(default=0)
    error: Mapped[str | None]
    started_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
