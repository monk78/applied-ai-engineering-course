from langgraph.graph import START, StateGraph
from langgraph.types import RetryPolicy

from nodes import State, search

builder = StateGraph(State)
builder.add_node(search, retry_policy=RetryPolicy(max_attempts=3))
builder.add_edge(START, "search")
graph = builder.compile()
