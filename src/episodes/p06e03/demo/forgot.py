from typing import TypedDict

from langgraph.graph import START, StateGraph


class State(TypedDict):
    notes: list[str]


def shout(state: State) -> dict:
    return {"notes": ["shout was here"]}


def double(state: State) -> dict:
    return {"notes": ["double was here"]}


builder = StateGraph(State)
builder.add_node(shout)
builder.add_node(double)
builder.add_edge(START, "shout")
builder.add_edge("shout", "double")
print(builder.compile().invoke({"notes": []}))
