import os
import sys
from typing import TypedDict

from langgraph.checkpoint.postgres import PostgresSaver
from langgraph.graph import END, START, StateGraph

from chat import DATABASE


class State(TypedDict):
    papers: int
    summary: str


def search(state: State) -> dict:
    print("search: this takes a long time")
    return {"papers": 6}


def summarise(state: State) -> dict:
    if "broken" in os.environ:
        sys.exit("summarise: the power is gone")
    return {"summary": f"a summary of {state['papers']} papers"}


builder = StateGraph(State)
builder.add_node(search)
builder.add_node(summarise)
builder.add_edge(START, "search")
builder.add_edge("search", "summarise")
builder.add_edge("summarise", END)

config = {"configurable": {"thread_id": "research-1"}}
with PostgresSaver.from_conn_string(DATABASE) as checkpointer:
    checkpointer.setup()
    graph = builder.compile(checkpointer=checkpointer)
    waiting = graph.get_state(config).next
    print("waiting:", waiting)
    print(graph.invoke(None if waiting else {"papers": 0}, config))
