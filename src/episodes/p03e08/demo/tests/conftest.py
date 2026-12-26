import pytest
from fastapi.testclient import TestClient
from sqlalchemy import NullPool, create_engine
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine

from research_assistant.database import get_session
from research_assistant.main import app
from research_assistant.models import Base

TEST_URL = "postgresql+psycopg://assistant:only-for-development@localhost:5432/test"

tables = create_engine(TEST_URL)
engine = create_async_engine(TEST_URL, poolclass=NullPool)


async def get_test_session():
    async with AsyncSession(engine, expire_on_commit=False) as session:
        yield session


@pytest.fixture
def client():
    Base.metadata.drop_all(tables)
    Base.metadata.create_all(tables)

    app.dependency_overrides[get_session] = get_test_session
    yield TestClient(app)
    app.dependency_overrides.clear()
