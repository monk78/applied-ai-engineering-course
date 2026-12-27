import sys
from operator import add
from typing import Annotated, TypedDict

from langgraph.checkpoint.postgres import PostgresSaver
from langgraph.graph import END, START, StateGraph

from llm import MODEL, client

RULES = {"role": "system", "content": "Answer in one short sentence."}
DATABASE = "postgresql://assistant:only-for-development@localhost:5432/assistant"


class State(TypedDict):
    messages: Annotated[list[dict], add]


def reply(state: State) -> dict:
    response = client.chat.completions.create(
        model=MODEL, temperature=0, messages=[RULES, *state["messages"]]
    )
    text = response.choices[0].message.content
    return {"messages": [{"role": "assistant", "content": text}]}


builder = StateGraph(State)
builder.add_node(reply)
builder.add_edge(START, "reply")
builder.add_edge("reply", END)

if __name__ == "__main__":
    thread, text = sys.argv[1:]
    config = {"configurable": {"thread_id": thread}}
    with PostgresSaver.from_conn_string(DATABASE) as checkpointer:
        checkpointer.setup()
        graph = builder.compile(checkpointer=checkpointer)
        result = graph.invoke({"messages": [{"role": "user", "content": text}]}, config)
        print(result["messages"][-1]["content"])
