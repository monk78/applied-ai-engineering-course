import sys
from typing import Literal

from langgraph.graph import END, START, StateGraph

from nodes import State, answer, give_up, grade, rewrite, search

MAX_TRIES = 3


def route(state: State) -> Literal["answer", "rewrite", "give_up"]:
    if state["useful"]:
        return "answer"
    if state["tries"] < MAX_TRIES:
        return "rewrite"
    return "give_up"


builder = StateGraph(State)
for node in (search, grade, rewrite, answer, give_up):
    builder.add_node(node)
builder.add_edge(START, "search")
builder.add_edge("search", "grade")
builder.add_conditional_edges("grade", route)
builder.add_edge("rewrite", "search")
builder.add_edge("answer", END)
builder.add_edge("give_up", END)
graph = builder.compile()

if __name__ == "__main__":
    start = {"question": sys.argv[1], "query": sys.argv[1], "tries": 0}
    for step in graph.stream(start, stream_mode="updates"):
        for node, update in step.items():
            value = next(iter(update.values()))
            print(f"{node}:", str(value).replace("\n", " ")[:170])
