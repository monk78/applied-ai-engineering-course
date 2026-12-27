from openai import OpenAI

from models import Chunk
from search import by_meaning

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
MODEL = "qwen3:4b-instruct"

RULES = """You answer questions about research papers.
Use only the sources below. After each sentence, cite its source, like [1].
If the sources do not contain the answer, reply only: I can't find that in your papers.
Answer in one or two sentences."""


def answer(question: str) -> tuple[str, list[Chunk]]:
    sources = by_meaning(question, 4)
    numbered = "\n\n".join(
        f"[{number}] {source.paper}, {source.section}\n{source.text}"
        for number, source in enumerate(sources, start=1)
    )
    response = client.chat.completions.create(
        model=MODEL,
        temperature=0,
        messages=[
            {"role": "system", "content": RULES},
            {"role": "user", "content": f"Sources:\n\n{numbered}\n\nQuestion: {question}"},
        ],
    )
    return response.choices[0].message.content or "", sources
