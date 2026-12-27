import re
from operator import add
from typing import Annotated, Literal, TypedDict

from langchain_core.runnables import RunnableConfig
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, Send, interrupt

from assistant.database import session_for
from assistant.llm import ask
from assistant.models import Audit
from assistant.search import hybrid

PLAN = """Write three short questions that help to answer the question below.
Only the questions, one per line, without numbers.

{question}"""
NOTE = """{text}

Answer from this text, in one sentence: {question}
If the text doesn't answer it, reply only: NOTHING"""
REPORT = """{notes}

Answer in two or three sentences: {question}
Use only the notes above. After every sentence, write the number of its note, like [1]."""


class Finding(TypedDict):
    note: str
    source: str


class State(TypedDict):
    question: str
    plan: list[str]
    findings: Annotated[list[Finding], add]
    report: str


def make_plan(state: State) -> dict:
    lines = ask(PLAN.format(question=state["question"]), max_tokens=100).splitlines()
    return {"plan": [line.strip(' "-') for line in lines if line.strip()][:3]}


def approve(state: State) -> Command[Literal["investigate", "__end__"]]:
    plan = interrupt(state["plan"])
    if not plan:
        return Command(goto=END, update={"report": "Stopped."})
    tasks = [Send("investigate", {"question": question}) for question in plan]
    return Command(goto=tasks, update={"plan": plan})


def investigate(task: dict, config: RunnableConfig) -> dict:
    question, person = task["question"], config["configurable"]["person"]
    with session_for(person) as session:
        chunk = next(iter(hybrid(session, question)), None)
        if chunk is None:
            return {"findings": []}
        session.add(Audit(person=person.name, action="read", paper=chunk.paper.name))
    note = ask(NOTE.format(text=chunk.text, question=question), max_tokens=80)
    if "nothing" in note.lower():
        return {"findings": []}
    return {"findings": [{"note": note, "source": f"{chunk.paper.name}, page {chunk.page}"}]}


def write_report(state: State) -> dict:
    if not state["findings"]:
        return {"report": "I can't find that in your papers."}
    notes = "\n".join(f"[{n}] {f['note']}" for n, f in enumerate(state["findings"], start=1))
    text = ask(REPORT.format(notes=notes, question=state["question"]))
    return {"report": only_with_source(text, state["findings"])}


def only_with_source(text: str, findings: list[Finding]) -> str:
    kept, used = [], set()
    for sentence in re.split(r"(?<=\])\s+|(?<=[.!?])\s+(?!\[)", text):
        numbers = {int(number) for number in re.findall(r"\[(\d+)\]", sentence)}
        if numbers and max(numbers) <= len(findings) and min(numbers) > 0:
            kept.append(sentence)
            used |= numbers
    if not kept:
        return "I can't find that in your papers."
    sources = "\n".join(
        f"[{number}] {findings[number - 1]['source']}" for number in sorted(used)
    )
    return f"{' '.join(kept)}\n\n{sources}"


builder = StateGraph(State)
builder.add_node(make_plan)
builder.add_node(approve)
builder.add_node(investigate)
builder.add_node(write_report)
builder.add_edge(START, "make_plan")
builder.add_edge("make_plan", "approve")
builder.add_edge("investigate", "write_report")
builder.add_edge("write_report", END)
