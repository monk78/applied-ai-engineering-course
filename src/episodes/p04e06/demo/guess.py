from pathlib import Path

from llm import client
from settings import settings

text = Path("paper.txt").read_text()
question = "How many words does this text have? Answer with a number."
response = client.chat.completions.create(
    model=settings.llm_model,
    messages=[{"role": "user", "content": f"{question}\n\n{text}"}],
    temperature=0,
    max_tokens=20,
)
print("The model says:", response.choices[0].message.content)
print("Python says:   ", len(text.split()))
