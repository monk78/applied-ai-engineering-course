import asyncio
from time import perf_counter

from download import fetch


async def main():
    async with asyncio.TaskGroup() as group:
        for title in ["Adam", "BERT", "GPT"]:
            group.create_task(fetch(title))


start = perf_counter()
asyncio.run(main())
print(f"{perf_counter() - start:.1f} s")
