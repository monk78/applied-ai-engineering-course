from pathlib import Path

from llm import client
from settings import settings

RULE = "Summarise the paper in two short sentences for a software engineer."
paper = Path("paper.txt").read_text()

response = client.chat.completions.create(
    model=settings.llm_model,
    messages=[{"role": "system", "content": RULE}, {"role": "user", "content": paper}],
)
print(response.choices[0].message.content)
