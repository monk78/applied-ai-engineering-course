import asyncio


class PageCounter:
    def __init__(self) -> None:
        self.total = 0

    async def add(self, pages: int) -> None:
        before = self.total
        await asyncio.sleep(0.1)  # save to the database
        self.total = before + pages
