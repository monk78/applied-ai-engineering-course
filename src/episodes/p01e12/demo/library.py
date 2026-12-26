import asyncio
from time import perf_counter

from research_assistant.fetching import fetch_all

titles = ["Adam", "BERT", "GPT", "LoRA", "ReAct", "RAG"]

for limit in [1, 3, 6]:
    start = perf_counter()
    files = asyncio.run(fetch_all(titles, limit))
    print(limit, "at a time:", f"{perf_counter() - start:.1f} s")

print(files)
