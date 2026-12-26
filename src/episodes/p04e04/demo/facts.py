from typing import Literal

from pydantic import BaseModel, Field


class PaperFacts(BaseModel):
    title: str
    authors: list[str]
    kind: Literal["software", "experiment", "survey"]
    problem: str = Field(description="The problem that the paper is about, in one sentence")
    methods: list[str] = Field(description="Techniques and tools that were used, a few words each")
    findings: list[str] = Field(description="What the paper claims, one short sentence each")
    sample_size: int | None = Field(description="Number of participants or texts, null if not given")
