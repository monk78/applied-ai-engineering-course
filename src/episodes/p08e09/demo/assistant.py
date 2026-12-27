from pathlib import Path

from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
RULES = """Answer in one or two sentences, only from the papers.
After each sentence, write its paper, like [nap].
If the papers don't contain the answer, reply only: I can't find that in your papers."""


def ask(question: str) -> str:
    papers = "\n\n".join(f"[{file.stem}] {file.read_text()}" for file in sorted(Path("papers").glob("*.txt")))
    reply = client.chat.completions.create(
        model="qwen3:4b-instruct",
        temperature=0,
        messages=[
            {"role": "system", "content": RULES},
            {"role": "user", "content": f"{papers}\n\nQuestion: {question}"},
        ],
    )
    return reply.choices[0].message.content or ""
