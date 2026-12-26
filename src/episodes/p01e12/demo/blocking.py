import asyncio
from time import perf_counter, sleep


async def fetch(title):
    sleep(1)


async def main():
    async with asyncio.TaskGroup() as group:
        for title in ["Adam", "BERT", "GPT"]:
            group.create_task(fetch(title))


start = perf_counter()
asyncio.run(main())
print(f"{perf_counter() - start:.1f} s")
