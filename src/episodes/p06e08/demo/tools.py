from openai import pydantic_function_tool
from pydantic import BaseModel, Field, ValidationError
from sqlalchemy import select
from sqlalchemy.orm import Session

from hybrid import hybrid
from models import Chunk, engine


class ToolError(Exception):
    """An error that the model can understand and repair."""


class SearchPapers(BaseModel):
    """Search in all papers. Use one search for one topic."""

    query: str = Field(description="A short question about one topic")

    def run(self) -> str:
        return "\n\n".join(f"{chunk.paper}: {chunk.text}" for chunk in hybrid(self.query, 3))


class ReadSection(BaseModel):
    """Read one section of one paper."""

    paper: str = Field(description="For example: umap")
    section: str = Field(description="The title of the section")

    def run(self) -> str:
        with Session(engine) as session:
            chunks = session.scalars(select(Chunk).where(Chunk.paper == self.paper)).all()
        titles = list(dict.fromkeys(chunk.section for chunk in chunks))
        if not chunks:
            raise ToolError(f"No paper {self.paper}")
        if self.section not in titles:
            raise ToolError(f"No section {self.section}. Call again with one of {titles}")
        return " ".join(chunk.text for chunk in chunks if chunk.section == self.section)


MODELS = {"search_papers": SearchPapers, "read_section": ReadSection}
TOOLS = [pydantic_function_tool(model, name=name) for name, model in MODELS.items()]


def run_tool(name: str, arguments: str) -> str:
    try:
        if name not in MODELS:
            raise ToolError(f"There is no tool called {name}")
        return MODELS[name].model_validate_json(arguments).run()
    except (ToolError, ValidationError) as error:
        return f"ERROR: {error}"
