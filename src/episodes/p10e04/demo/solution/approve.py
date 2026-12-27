import sys

from langgraph.types import Command

from assistant.database import session_for
from assistant.memory import open_graph
from assistant.models import Research
from people import PEOPLE

name, research_id, *without = sys.argv[1:]
person = PEOPLE[name]
with session_for(person) as session:
    if session.get(Research, research_id) is None:
        sys.exit("There is no such research")

config = {"configurable": {"thread_id": research_id, "person": person}}
with open_graph() as graph:
    plan = graph.get_state(config).values["plan"]
    plan = [line for number, line in enumerate(plan, start=1) if str(number) not in without]
    state = graph.invoke(Command(resume=plan), config)
with session_for(person) as session:
    session.get(Research, research_id).report = state["report"]
print(state["report"])
