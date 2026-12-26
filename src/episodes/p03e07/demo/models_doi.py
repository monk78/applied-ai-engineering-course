from sqlalchemy import ForeignKey
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


class Paper(Base):
    __tablename__ = "papers"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(unique=True)
    year: Mapped[int]
    pages: Mapped[int | None]
    read: Mapped[bool] = mapped_column(default=False)
    doi: Mapped[str | None] = mapped_column(index=True)
    chunks: Mapped[list["Chunk"]] = relationship(back_populates="paper")


class Chunk(Base):
    __tablename__ = "chunks"

    id: Mapped[int] = mapped_column(primary_key=True)
    paper_id: Mapped[int] = mapped_column(ForeignKey("papers.id", ondelete="CASCADE"))
    text: Mapped[str]
    paper: Mapped[Paper] = relationship(back_populates="chunks")
