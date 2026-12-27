from typing import Literal, TypedDict

from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt

from hybrid import hybrid
from llm import MODEL, client

TASK = """We have papers about these Python libraries: arviz, foolbox, hdbscan, pingouin,
seaborn, umap. Write a plan with three short searches for this question.
Only the three searches, one per line, without numbers."""


class State(TypedDict):
    question: str
    plan: list[str]
    findings: list[str]


def make_plan(state: State) -> dict:
    messages = [{"role": "user", "content": f"{TASK}\n\n{state['question']}"}]
    response = client.chat.completions.create(
        model=MODEL, temperature=0, max_tokens=80, messages=messages
    )
    lines = response.choices[0].message.content.splitlines()
    return {"plan": [line.strip(' "') for line in lines if line.strip()][:3]}


def approve(state: State) -> Command[Literal["search", "__end__"]]:
    decision = interrupt({"question": "Is this plan okay?", "plan": state["plan"]})
    if decision["action"] == "stop":
        return Command(goto=END)
    return Command(goto="search", update={"plan": decision.get("plan", state["plan"])})


def search(state: State) -> dict:
    found = [f"{query} -> {hybrid(query, 1)[0].paper}" for query in state["plan"]]
    return {"findings": found}


builder = StateGraph(State)
builder.add_node(make_plan)
builder.add_node(approve)
builder.add_node(search)
builder.add_edge(START, "make_plan")
builder.add_edge("make_plan", "approve")
builder.add_edge("search", END)
