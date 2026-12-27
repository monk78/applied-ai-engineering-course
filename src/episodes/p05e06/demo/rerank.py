from openai import OpenAI
from pydantic import BaseModel

from models import Chunk

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
MODEL = "qwen3:4b-instruct"


class Ranking(BaseModel):
    best_numbers: list[int]


def rerank(question: str, chunks: list[Chunk], limit: int = 4) -> list[Chunk]:
    texts = "\n\n".join(f"[{i}] {chunk.text}" for i, chunk in enumerate(chunks))
    task = f"Which {limit} texts help most to answer this question? Best first: {question}"
    response = client.chat.completions.parse(
        model=MODEL,
        temperature=0,
        response_format=Ranking,
        messages=[{"role": "user", "content": f"{texts}\n\n{task}"}],
    )
    ranking = response.choices[0].message.parsed
    numbers = dict.fromkeys(ranking.best_numbers if ranking else [])
    print(numbers)
    return [chunks[i] for i in numbers if 0 <= i < len(chunks)][:limit]
