import asyncio

from download import fetch


async def main():
    file = fetch("Adam")
    print(file)


asyncio.run(main())
