import asyncio


async def fetch(title):
    print("start", title)
    await asyncio.sleep(1)
    print("done ", title)
    return f"{title}.pdf"
