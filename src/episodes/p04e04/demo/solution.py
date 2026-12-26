from pathlib import Path

from pydantic import BaseModel, Field

from llm import client
from settings import settings

QUESTION = "Give me the name and the authors of this software as JSON."


class Credits(BaseModel):
    software: str
    authors: list[str] = Field(max_length=5)


for name in ["tokenizers", "umap"]:
    text = Path(f"papers/{name}.txt").read_text()
    completion = client.chat.completions.parse(
        model=settings.llm_model,
        messages=[{"role": "user", "content": f"{QUESTION}\n\n{text}"}],
        response_format=Credits,
        temperature=0,
        max_tokens=200,
    )
    credits = completion.choices[0].message.parsed
    invented = [author for author in credits.authors if author not in text]
    print(credits.software, "is ok" if not invented else f"has invented authors: {invented}")
