from pathlib import Path

from llm import client
from settings import settings

abstract = Path("paper.txt").read_text().split("\n\n")[2]
messages = [
    {"role": "system", "content": "Use only the text you get. Answer in one short sentence."},
    {"role": "user", "content": abstract},
]

for question in ["What is a token?", "Why can it be slow?"]:
    messages.append({"role": "user", "content": question})
    response = client.chat.completions.create(model=settings.llm_model, messages=messages)
    answer = response.choices[0].message.content
    messages.append({"role": "assistant", "content": answer})
    print(f"{response.usage.prompt_tokens} tokens in: {answer}")
