import asyncio

from research_assistant import library
from research_assistant.counter import PageCounter
from research_assistant.search import count_word


def test_punctuation_does_not_hide_a_word():
    assert count_word("A weight. A weight, too", "weight") == 2


def test_the_library_does_not_depend_on_the_folder():
    assert library.FILE.is_absolute()


def test_no_pages_are_lost():
    async def add_all():
        counter = PageCounter()
        async with asyncio.TaskGroup() as group:
            for pages in [15, 16, 12]:
                group.create_task(counter.add(pages))
        return counter.total

    assert asyncio.run(add_all()) == 43
