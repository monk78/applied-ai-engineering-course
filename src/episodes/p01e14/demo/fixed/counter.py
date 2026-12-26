import asyncio


class PageCounter:
    def __init__(self) -> None:
        self.total = 0
        self.lock = asyncio.Lock()

    async def add(self, pages: int) -> None:
        async with self.lock:
            before = self.total
            await asyncio.sleep(0.1)  # save to the database
            self.total = before + pages
