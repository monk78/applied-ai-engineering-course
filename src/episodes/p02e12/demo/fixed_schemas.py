from pydantic import BaseModel, ConfigDict, Field


class NewPaper(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    title: str = Field(min_length=1, max_length=200)
    year: int = Field(ge=1900, le=2100)


class Paper(NewPaper):
    id: int
