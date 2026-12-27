import json
import sys

from langgraph.checkpoint.postgres import PostgresSaver
from langgraph.types import Command

from research import builder

DATABASE = "postgresql://assistant:only-for-development@localhost:5432/assistant"

thread, command, *rest = sys.argv[1:]
if command == "ask":
    message = {"question": rest[0]}
elif command == "change":
    message = Command(resume={"action": "go", "plan": rest})
else:
    message = Command(resume={"action": command})

with PostgresSaver.from_conn_string(DATABASE) as checkpointer:
    checkpointer.setup()
    graph = builder.compile(checkpointer=checkpointer)
    result = graph.invoke(message, {"configurable": {"thread_id": thread}})

if "__interrupt__" in result:
    print("WAITING:", json.dumps(result["__interrupt__"][0].value, indent=2))
else:
    print("DONE:", json.dumps(result.get("findings"), indent=2))
