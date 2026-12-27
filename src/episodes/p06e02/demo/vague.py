import sys

import agent
from tools import run_tool


def vague_tool(name: str, arguments: str) -> str:
    result = run_tool(name, arguments)
    return "ERROR 422" if result.startswith("ERROR") else result


agent.run_tool = vague_tool
print(agent.ask(sys.argv[1]))
