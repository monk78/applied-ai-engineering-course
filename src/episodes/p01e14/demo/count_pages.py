import asyncio

from research_assistant.counter import PageCounter


async def main():
    counter = PageCounter()
    async with asyncio.TaskGroup() as group:
        for pages in [15, 16, 12]:
            group.create_task(counter.add(pages))
    print("Total:", counter.total)


asyncio.run(main())
