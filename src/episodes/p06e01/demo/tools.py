from openai import pydantic_function_tool
from pydantic import BaseModel, Field

from hybrid import hybrid


class SearchPapers(BaseModel):
    """Search the user's research papers. Use one search for one topic."""

    query: str = Field(description="A short question about one topic")


TOOLS = [pydantic_function_tool(SearchPapers, name="search_papers")]


def search_papers(query: str) -> str:
    return "\n\n".join(f"{chunk.paper}: {chunk.text}" for chunk in hybrid(query, 3))
