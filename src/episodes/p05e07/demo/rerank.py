import re

from openai import OpenAI

from models import Chunk

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
MODEL = "qwen3:4b-instruct"
TASK = """Which three of these texts help most to answer the question?
Reply only with their numbers, best first, like: 5, 2, 7"""


def rerank(question: str, chunks: list[Chunk]) -> list[Chunk]:
    texts = "\n\n".join(f"[{i}] {chunk.text}" for i, chunk in enumerate(chunks))
    response = client.chat.completions.create(
        model=MODEL,
        temperature=0,
        max_tokens=30,
        messages=[
            {"role": "user", "content": f"{texts}\n\n{TASK}\n\nQuestion: {question}"}
        ],
    )
    reply = response.choices[0].message.content or ""
    numbers = dict.fromkeys(int(number) for number in re.findall(r"\d+", reply))
    return [chunks[i] for i in numbers if i < len(chunks)] or chunks[:3]
