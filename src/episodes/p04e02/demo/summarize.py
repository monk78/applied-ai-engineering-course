from pathlib import Path

from llm import client
from settings import settings

SYSTEM = "You summarise research papers for software engineers. Use only the text you get."
abstract = Path("paper.txt").read_text().split("\n\n")[2]

response = client.chat.completions.create(
    model=settings.llm_model,
    messages=[
        {"role": "system", "content": SYSTEM},
        {"role": "user", "content": f"Summarise this in two sentences:\n\n{abstract}"},
    ],
    temperature=0.2,
    max_tokens=200,
)

choice = response.choices[0]
print(choice.message.content)
print()
print("Finish reason:", choice.finish_reason)
print("Tokens in:    ", response.usage.prompt_tokens)
print("Tokens out:   ", response.usage.completion_tokens)
