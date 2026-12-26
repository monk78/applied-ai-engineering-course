from pathlib import Path

from pydantic import BaseModel

from llm import client
from settings import settings


class Forced(BaseModel):
    year: int
    participants: int


class Honest(BaseModel):
    year: int | None
    participants: int | None


text = Path("papers/tokenizers.txt").read_text()

for shape in [Forced, Honest]:
    completion = client.chat.completions.parse(
        model=settings.llm_model,
        messages=[{"role": "user", "content": f"Extract the facts.\n\n<paper>\n{text}</paper>"}],
        response_format=shape,
        temperature=0,
        max_tokens=100,
    )
    print(completion.choices[0].message.parsed)
