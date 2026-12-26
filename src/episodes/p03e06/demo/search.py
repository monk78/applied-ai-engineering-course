from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from research_assistant.models import Paper


class PaperRepository:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    def add(self, paper: Paper) -> None:
        self.session.add(paper)

    async def get(self, paper_id: int) -> Paper | None:
        return await self.session.get(Paper, paper_id)

    async def newest(self, limit: int = 10) -> list[Paper]:
        question = (
            select(Paper)
            .options(selectinload(Paper.chunks))
            .order_by(Paper.year.desc(), Paper.id)
            .limit(limit)
        )
        return list(await self.session.scalars(question))

    async def search(self, word: str) -> list[Paper]:
        question = (
            select(Paper)
            .where(Paper.title.ilike(f"%{word}%"))
            .options(selectinload(Paper.chunks))
            .order_by(Paper.title)
        )
        return list(await self.session.scalars(question))
