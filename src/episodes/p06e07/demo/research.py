import re
import sys
import time
from operator import add
from pathlib import Path
from typing import Annotated, TypedDict

from langgraph.graph import END, START, StateGraph
from langgraph.types import Send

from hybrid import hybrid
from llm import MODEL, client


class Finding(TypedDict):
    question: str
    note: str
    source: str


class State(TypedDict):
    topic: str
    questions: list[str]
    findings: Annotated[list[Finding], add]
    report: str


def ask(prompt: str) -> str:
    messages = [{"role": "user", "content": prompt}]
    response = client.chat.completions.create(
        model=MODEL, temperature=0, max_tokens=250, messages=messages
    )
    return response.choices[0].message.content.strip()


def make_plan(state: State) -> dict:
    reply = ask(f"""We have papers about seaborn, umap, hdbscan, pingouin, arviz and foolbox.
Write three short questions that these papers can answer, for this topic: {state["topic"]}
Only the questions, one per line, without numbers.""")
    return {"questions": [line.strip() for line in reply.splitlines() if line.strip()][:3]}


def fan_out(state: State) -> list[Send]:
    return [Send("investigate", {"question": question}) for question in state["questions"]]


def investigate(task: dict) -> dict:
    chunk = hybrid(task["question"], 1)[0]
    note = ask(f"{chunk.text}\n\nAnswer from this text, in one sentence: {task['question']}")
    source = f"{chunk.paper}, page {chunk.page}"
    return {"findings": [{"question": task["question"], "note": note, "source": source}]}


def write_report(state: State) -> dict:
    notes = "\n".join(f"[{n}] {f['note']}" for n, f in enumerate(state["findings"], start=1))
    text = ask(f"""{notes}

Write a short paragraph about: {state["topic"]}
Use only the notes above. After every sentence, write the number of its note, like [1].""")
    cited = sorted({int(n) for n in re.findall(r"\[(\d+)\]", text)})
    known = [n for n in cited if n <= len(state["findings"])]
    sources = "\n".join(f"[{n}] {state['findings'][n - 1]['source']}" for n in known)
    return {"report": f"{text}\n\n{sources}"}


builder = StateGraph(State)
builder.add_node(make_plan)
builder.add_node(investigate)
builder.add_node(write_report)
builder.add_edge(START, "make_plan")
builder.add_conditional_edges("make_plan", fan_out, ["investigate"])
builder.add_edge("investigate", "write_report")
builder.add_edge("write_report", END)
graph = builder.compile()

if __name__ == "__main__":
    begin = time.monotonic()
    for step in graph.stream({"topic": sys.argv[1]}, stream_mode="updates"):
        for node, update in step.items():
            print(f"{time.monotonic() - begin:3.0f}s {node}")
            for finding in update.get("findings", []):
                print("    ", finding["question"], "->", finding["source"])
    Path("report.md").write_text(update["report"])
