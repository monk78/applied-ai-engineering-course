from typing import Literal

from pydantic import BaseModel, Field


class PaperFacts(BaseModel):
    title: str
    authors: list[str]
    kind: Literal["software", "experiment", "survey"]
    methods: list[str] = Field(max_length=3, description="Tools it is built with, by name")
    findings: list[str] = Field(max_length=3, description="Main claims, under 12 words each")
    participants: int | None = Field(description="People in the study, null if not given")
