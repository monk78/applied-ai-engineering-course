import asyncio

from search import PaperRepository
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine

from research_assistant.database import engine


async def main() -> None:
    async with AsyncSession(create_async_engine(engine.url)) as session:
        for paper in await PaperRepository(session).search("lora"):
            print(paper.title, paper.year)


asyncio.run(main())
