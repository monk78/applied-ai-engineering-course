import asyncio

from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine

from research_assistant.database import engine
from research_assistant.models import Paper
from research_assistant.repository import PaperRepository

async_engine = create_async_engine(engine.url)


async def main() -> None:
    async with AsyncSession(async_engine) as session:
        papers = PaperRepository(session)
        papers.add(Paper(title="Mamba", year=2023))
        await session.commit()

        for paper in await papers.newest(limit=3):
            print(paper.year, paper.title, len(paper.chunks))
    await async_engine.dispose()


asyncio.run(main())
