from pathlib import Path

from llm import client
from settings import settings

text = Path("papers/umap.txt").read_text()

for wish in ["Write a short summary.", "Write a summary with at most 20 words."]:
    response = client.chat.completions.create(
        model=settings.llm_model,
        messages=[{"role": "user", "content": f"{wish}\n\n<paper>\n{text}</paper>"}],
        temperature=0,
    )
    words = len(response.choices[0].message.content.split())
    print(f"{words:3} words  <-  {wish}")
