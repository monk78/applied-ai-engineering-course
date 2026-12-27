import json
import sys
from pathlib import Path

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.types import Command

from assistant.agent import builder
from assistant.security import Person

graph = builder.compile(checkpointer=InMemorySaver())
cases = json.loads(Path("evaluation/cases.json").read_text())
failed = 0
for number, case in enumerate(cases):
    person = Person("evaluation", case["teams"])
    config = {"configurable": {"thread_id": str(number), "person": person}}
    state = graph.invoke({"question": case["question"]}, config)
    state = graph.invoke(Command(resume=state["plan"]), config)
    missing = [text for text in case["expect"] if text not in state["report"]]
    failed += bool(missing)
    mark = "missing: " + ", ".join(missing) if missing else "ok"
    print(f"{case['teams'][-1]:11} {case['question'][:42]:42} {mark}", flush=True)

print(f"{len(cases) - failed} of {len(cases)} correct")
sys.exit(1 if failed else 0)
