import asyncio


async def fetch(title: str) -> str:
    """Stands in for a real download, which comes later."""
    await asyncio.sleep(0.5)
    return f"{title}.pdf"


async def fetch_all(titles: list[str], limit: int = 3) -> list[str]:
    """Fetch many papers, but only a few at the same time."""
    gate = asyncio.Semaphore(limit)

    async def fetch_one(title: str) -> str:
        async with gate:
            return await fetch(title)

    async with asyncio.TaskGroup() as group:
        tasks = [group.create_task(fetch_one(title)) for title in titles]
    return [task.result() for task in tasks]
