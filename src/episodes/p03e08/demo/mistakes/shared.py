import asyncio

from research_assistant.database import new_session
from research_assistant.repository import PaperRepository

session = new_session()


async def request():
    return len(await PaperRepository(session).newest())


async def main():
    print(await asyncio.gather(request(), request()))


asyncio.run(main())
