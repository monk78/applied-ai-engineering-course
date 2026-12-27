import sys

import agent


def broken_tool(name: str, arguments: str) -> str:
    return "ERROR: The database is busy. Please try again."


agent.run_tool = broken_tool
print(agent.ask(sys.argv[1]))
