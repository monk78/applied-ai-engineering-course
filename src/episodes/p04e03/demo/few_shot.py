import sys

from llm import client
from settings import settings

TASK = "Create a citation key for this paper. Answer with the key only."
PAPER = "Leland McInnes, 2018, UMAP: Uniform Manifold Approximation and Projection"
EXAMPLES = [
    ("Lincoln Mullen, 2018, Fast, Consistent Tokenization of Text", "mullen-18-fast"),
    ("Julia Silge, 2016, tidytext: Text Mining in R", "silge-16-tidytext"),
]

messages = [{"role": "system", "content": TASK}]
if "examples" in sys.argv:
    for paper, key in EXAMPLES:
        messages.append({"role": "user", "content": paper})
        messages.append({"role": "assistant", "content": key})
messages.append({"role": "user", "content": PAPER})

response = client.chat.completions.create(
    model=settings.llm_model, messages=messages, temperature=0
)
print(response.choices[0].message.content)
