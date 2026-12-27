from typing import TypedDict

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import START, StateGraph
from langgraph.types import Command, interrupt


class State(TypedDict):
    answer: str


def approve(state: State) -> dict:
    print("sending an email to the boss")
    return {"answer": interrupt("Is this okay?")}


builder = StateGraph(State)
builder.add_node(approve)
builder.add_edge(START, "approve")
graph = builder.compile(checkpointer=InMemorySaver())

config = {"configurable": {"thread_id": "1"}}
graph.invoke({"answer": ""}, config)
print("... the boss says yes ...")
graph.invoke(Command(resume="yes"), config)
