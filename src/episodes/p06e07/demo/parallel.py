import time
from operator import add
from typing import Annotated, TypedDict

from langgraph.graph import START, StateGraph
from langgraph.types import Send


class State(TypedDict):
    words: list[str]
    results: Annotated[list[str], add]


def fan_out(state: State) -> list[Send]:
    return [Send("work", word) for word in state["words"]]


def work(word: str) -> dict:
    time.sleep(1)
    return {"results": [word.upper()]}


builder = StateGraph(State)
builder.add_node(work)
builder.add_conditional_edges(START, fan_out, ["work"])
graph = builder.compile()

begin = time.monotonic()
print(graph.invoke({"words": ["one", "two", "three", "four"]})["results"])
print(f"{time.monotonic() - begin:.1f} seconds")
