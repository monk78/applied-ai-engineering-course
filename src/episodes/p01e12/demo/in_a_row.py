import asyncio
from time import perf_counter

from download import fetch


async def main():
    for title in ["Adam", "BERT", "GPT"]:
        await fetch(title)


start = perf_counter()
asyncio.run(main())
print(f"{perf_counter() - start:.1f} s")
