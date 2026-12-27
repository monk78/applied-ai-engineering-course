from collections.abc import Iterator
from contextlib import contextmanager

from langgraph.checkpoint.postgres import PostgresSaver
from langgraph.graph.state import CompiledStateGraph
from psycopg.rows import dict_row
from psycopg_pool import ConnectionPool

from assistant.agent import builder
from assistant.settings import settings

OPTIONS = {"options": "-csearch_path=agent", "autocommit": True, "row_factory": dict_row}


@contextmanager
def open_graph() -> Iterator[CompiledStateGraph]:
    """The agent, with its memory in our database. So it survives a pause of hours."""
    url = settings.database_url.get_secret_value().replace("+psycopg", "")
    with ConnectionPool(url, kwargs=OPTIONS) as pool:
        saver = PostgresSaver(pool)
        saver.setup()
        yield builder.compile(checkpointer=saver)
