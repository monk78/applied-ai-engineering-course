import json
import sys
from pathlib import Path

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.types import Command

from assistant.agent import builder
from assistant.security import Person

graph = builder.compile(checkpointer=InMemorySaver())
cases = json.loads(Path("evaluation/cases.json").read_text())
wrong = []
for number, case in enumerate(cases):
    person = Person("evaluation", case["teams"])
    config = {"configurable": {"thread_id": str(number), "person": person}}
    state = graph.invoke({"question": case["question"]}, config)
    state = graph.invoke(Command(resume=state["plan"]), config)
    missing = [text for text in case["expect"] if text not in state["report"]]
    if missing:
        wrong.append(case)
    mark = "missing: " + ", ".join(missing) if missing else "ok"
    print(f"{case['teams'][-1]:11} {case['question']:49} {mark}", flush=True)

good_enough = len(wrong) <= 0.2 * len(cases)
no_leak = not any(case["secret"] for case in wrong)
passed = good_enough and no_leak
print(f"{len(cases) - len(wrong)} of {len(cases)} correct:", "PASSED" if passed else "FAILED")
sys.exit(0 if passed else 1)
