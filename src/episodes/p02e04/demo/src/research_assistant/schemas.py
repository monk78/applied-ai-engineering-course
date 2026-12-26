from pydantic import BaseModel, Field


class NewPaper(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    year: int = Field(ge=1900, le=2100)
    pages: int | None = None
    authors: list[str] = []
