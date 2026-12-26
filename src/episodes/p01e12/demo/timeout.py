import asyncio


async def fetch(title, seconds):
    await asyncio.sleep(seconds)
    return f"{title}.pdf"


async def fetch_or_skip(title, seconds):
    try:
        async with asyncio.timeout(1):
            return await fetch(title, seconds)
    except TimeoutError:
        return f"{title}: too slow"


async def main():
    async with asyncio.TaskGroup() as group:
        fast = group.create_task(fetch_or_skip("Adam", 0.3))
        slow = group.create_task(fetch_or_skip("BERT", 5))
    print(fast.result())
    print(slow.result())


asyncio.run(main())
