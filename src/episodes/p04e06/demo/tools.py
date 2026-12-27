from typing import Literal

import openai
from pydantic import BaseModel, Field, ValidationError

from library import find_papers


class FindPapers(BaseModel):
    """Look up papers in the user's own library."""

    status: Literal["read", "unread"] = Field(description="Has the user read them?")


TOOLS = [openai.pydantic_function_tool(FindPapers, name="find_papers")]


def run(name: str, arguments: str) -> str:
    if name != "find_papers":
        return f"There is no tool called {name}"
    try:
        request = FindPapers.model_validate_json(arguments)
    except ValidationError as error:
        return f"Wrong arguments: {error}"
    return str(find_papers(request.status))
