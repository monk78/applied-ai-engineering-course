import sys
from operator import add
from typing import Annotated, Literal, TypedDict

from langgraph.graph import END, START, StateGraph

from llm import MODEL, client
from tools import TOOLS, run_tool

RULES = """You are a research assistant. For facts, always use your tools first.
If a tool returns an error, call it again with a better value. Never ask the user.
Answer in one or two sentences."""


class State(TypedDict):
    messages: Annotated[list[dict], add]


def model(state: State) -> dict:
    response = client.chat.completions.create(
        model=MODEL, temperature=0, messages=state["messages"], tools=TOOLS
    )
    return {"messages": [response.choices[0].message.model_dump(exclude_none=True)]}


def tools(state: State) -> dict:
    results = []
    for call in state["messages"][-1]["tool_calls"]:
        name, arguments = call["function"]["name"], call["function"]["arguments"]
        content = run_tool(name, arguments)
        results.append({"role": "tool", "tool_call_id": call["id"], "content": content})
    return {"messages": results}


def route(state: State) -> Literal["tools", "__end__"]:
    return "tools" if state["messages"][-1].get("tool_calls") else END


builder = StateGraph(State)
builder.add_node(model)
builder.add_node(tools)
builder.add_edge(START, "model")
builder.add_conditional_edges("model", route)
builder.add_edge("tools", "model")
graph = builder.compile()

if __name__ == "__main__":
    question = [
        {"role": "system", "content": RULES},
        {"role": "user", "content": sys.argv[1]},
    ]
    for step in graph.stream({"messages": question}, stream_mode="updates"):
        for node, update in step.items():
            last = update["messages"][-1]
            calls = [call["function"]["arguments"] for call in last.get("tool_calls", [])]
            print(f"{node}:", " ".join(calls) or last["content"])
