import asyncio

from research_assistant.counter import PageCounter


class Traced(PageCounter):
    async def add(self, pages):
        print("start", pages, "total is", self.total)
        await super().add(pages)
        print("end  ", pages, "total is", self.total)


async def main():
    counter = Traced()
    async with asyncio.TaskGroup() as group:
        for pages in [15, 16, 12]:
            group.create_task(counter.add(pages))


asyncio.run(main())
