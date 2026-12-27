from operator import add
from typing import Annotated, TypedDict

from langgraph.graph import END, START, StateGraph


class State(TypedDict):
    word: str
    notes: Annotated[list[str], add]


def shout(state: State) -> dict:
    return {"word": state["word"].upper(), "notes": ["shout was here"]}


def double(state: State) -> dict:
    return {"word": state["word"] * 2, "notes": ["double was here"]}


builder = StateGraph(State)
builder.add_node(shout)
builder.add_node(double)
builder.add_edge(START, "shout")
builder.add_edge("shout", "double")
builder.add_edge("double", END)
graph = builder.compile()

if __name__ == "__main__":
    print(graph.invoke({"word": "hey", "notes": []}))
