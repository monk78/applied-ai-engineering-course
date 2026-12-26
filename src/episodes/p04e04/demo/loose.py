import json
from pathlib import Path

from llm import client
from settings import settings

for name in ["tokenizers", "umap"]:
    text = Path(f"papers/{name}.txt").read_text()
    response = client.chat.completions.create(
        model=settings.llm_model,
        messages=[{"role": "user", "content": f"Describe this software as short JSON.\n\n{text}"}],
        temperature=0,
    )
    fields = list(json.loads(response.choices[0].message.content))
    print(f"{name}: {fields}")
