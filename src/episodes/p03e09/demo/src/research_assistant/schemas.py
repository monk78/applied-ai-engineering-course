from pydantic import BaseModel, ConfigDict, Field


class NewUser(BaseModel):
    email: str = Field(max_length=200)
    password: str = Field(min_length=12, max_length=200)


class NewPaper(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    year: int = Field(ge=1900, le=2100)


class PaperOut(NewPaper):
    model_config = ConfigDict(from_attributes=True)

    id: int
