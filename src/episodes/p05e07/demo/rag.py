from openai import OpenAI

from hybrid import hybrid

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
MODEL = "qwen3:4b-instruct"
RULES = """Answer the question in one sentence. Use only the sources.
If the sources do not contain the answer, reply only: I can't find that in your papers."""


def ask_model(rules: str, content: str) -> str:
    response = client.chat.completions.create(
        model=MODEL,
        temperature=0,
        max_tokens=100,
        messages=[
            {"role": "system", "content": rules},
            {"role": "user", "content": content},
        ],
    )
    return response.choices[0].message.content or ""


def answer(question: str) -> tuple[str, str]:
    sources = "\n\n".join(chunk.text for chunk in hybrid(question, 4))
    return ask_model(RULES, f"Sources:\n{sources}\n\nQuestion: {question}"), sources
