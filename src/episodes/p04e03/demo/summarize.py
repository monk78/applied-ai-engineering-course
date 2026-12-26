import sys
from pathlib import Path

from llm import client
from prompts import render
from settings import settings


def summarize(text: str, version: str) -> str:
    response = client.chat.completions.create(
        model=settings.llm_model,
        messages=[{"role": "user", "content": render(f"summary.{version}", text=text)}],
        temperature=0,
        max_tokens=250,
    )
    return response.choices[0].message.content


if __name__ == "__main__":
    version, paper = sys.argv[1:]
    print(summarize(Path(f"papers/{paper}.txt").read_text(), version))
