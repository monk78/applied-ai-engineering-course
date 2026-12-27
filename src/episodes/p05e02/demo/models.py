from pgvector.sqlalchemy import Vector
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

engine = create_engine(
    "postgresql+psycopg://assistant:only-for-development@localhost:5432/assistant"
)


class Base(DeclarativeBase):
    pass


class Paper(Base):
    __tablename__ = "papers"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(unique=True)
    summary: Mapped[str]
    embedding: Mapped[list[float]] = mapped_column(Vector(768))
