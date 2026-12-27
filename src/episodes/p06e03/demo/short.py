from typing import Literal

from langgraph.graph import END, START, StateGraph

from small import State, double, shout


def route(state: State) -> Literal["double", "__end__"]:
    return "double" if len(state["word"]) < 5 else END


builder = StateGraph(State)
builder.add_node(shout)
builder.add_node(double)
builder.add_edge(START, "shout")
builder.add_conditional_edges("shout", route)
builder.add_edge("double", END)
graph = builder.compile()

if __name__ == "__main__":
    print(graph.invoke({"word": "hey", "notes": []})["word"])
    print(graph.invoke({"word": "goodbye", "notes": []})["word"])
