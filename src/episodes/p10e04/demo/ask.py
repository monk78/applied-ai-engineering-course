import sys

from assistant.database import session_for
from assistant.memory import open_graph
from assistant.models import Research
from people import PEOPLE

name, research_id, question = sys.argv[1:]
person = PEOPLE[name]
with session_for(person) as session:
    session.add(Research(id=research_id, person=name, question=question))

config = {"configurable": {"thread_id": research_id, "person": person}}
with open_graph() as graph:
    state = graph.invoke({"question": question}, config)
for number, line in enumerate(state["plan"], start=1):
    print(f"{number}. {line}")
