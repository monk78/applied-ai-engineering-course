import json
from pathlib import Path

from openai.types.chat import ChatCompletionMessage

from agent import ask


def replay(name: str):
    replies = iter(json.loads(Path(f"{name}.json").read_text()))
    return lambda messages: ChatCompletionMessage(**next(replies))


def test_repairs_a_wrong_section():
    asked = []

    def tool(name: str, arguments: str) -> str:
        asked.append(json.loads(arguments)["section"])
        return "Some text" if asked[-1] == "Statement of need" else "ERROR: No such section"

    run = ask("What is in Statement of Need?", model=replay("repair"), tool=tool)

    assert asked == ["Statement of Need", "Statement of need"]
    assert run.answer.startswith("The")


def test_stops_after_six_steps():
    call = {"id": "1", "type": "function", "function": {"name": "read_section", "arguments": "{}"}}
    stubborn = ChatCompletionMessage(role="assistant", tool_calls=[call])

    run = ask("...", model=lambda messages: stubborn, tool=lambda name, arguments: "ERROR")

    assert len(run.path) == 6
    assert run.answer == "I stopped: too many steps."
