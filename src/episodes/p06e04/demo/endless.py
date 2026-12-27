import graph
from langgraph.errors import GraphRecursionError
from langgraph.graph import END, START, StateGraph


def search(state: graph.State) -> dict:
    return {"tries": state["tries"] + 1}


builder = StateGraph(graph.State)
builder.add_node(search)
builder.add_edge(START, "search")
builder.add_conditional_edges("search", lambda state: END if state.get("useful") else "search")

try:
    builder.compile().invoke({"tries": 0}, config={"recursion_limit": 10})
except GraphRecursionError as error:
    print(type(error).__name__, str(error)[:70])
