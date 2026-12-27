import asyncio

import pytest
from service import ask


async def three_errors_then_a_question() -> str:
    for _ in range(3):
        with pytest.raises(ValueError):
            await ask("x" * 201)
    async with asyncio.timeout(1):
        return await ask("Does a nap help?")


def test_errors_do_not_block_other_people():
    assert "nap" in asyncio.run(three_errors_then_a_question())
