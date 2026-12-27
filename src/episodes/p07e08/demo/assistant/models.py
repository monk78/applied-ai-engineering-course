from pgvector.sqlalchemy import Vector
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

from assistant.settings import settings

engine = create_engine(settings.database_url.get_secret_value(), pool_pre_ping=True)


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


class SavedAnswer(Base):
    __tablename__ = "saved_answers"

    key: Mapped[str] = mapped_column(primary_key=True)
    text: Mapped[str]
