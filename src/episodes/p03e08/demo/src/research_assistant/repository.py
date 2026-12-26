from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from research_assistant.models import Paper


class PaperRepository:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def add(self, paper: Paper) -> None:
        self.session.add(paper)
        await self.session.flush()

    async def newest(self, limit: int = 10) -> list[Paper]:
        question = select(Paper).order_by(Paper.year.desc(), Paper.id).limit(limit)
        return list(await self.session.scalars(question))
