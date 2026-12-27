from collections.abc import Callable
from dataclasses import dataclass, field

from openai.types.chat import ChatCompletionMessage

from llm import MODEL, client
from tools import TOOLS, run_tool

RULES = """You are a research assistant. For facts, always use your tools first.
If a tool returns an error, don't answer yet. Call the tool again with a better value.
Answer in one or two sentences."""


def ask_model(messages: list) -> ChatCompletionMessage:
    response = client.chat.completions.create(
        model=MODEL, temperature=0, messages=messages, tools=TOOLS
    )
    return response.choices[0].message


@dataclass
class Run:
    answer: str = ""
    path: list[str] = field(default_factory=list)


def ask(question: str, model: Callable = ask_model, tool: Callable = run_tool) -> Run:
    run = Run(answer="I stopped: too many steps.")
    messages = [{"role": "system", "content": RULES}, {"role": "user", "content": question}]
    for _ in range(6):
        message = model(messages)
        messages.append(message)
        if not message.tool_calls:
            run.answer = message.content
            break
        for call in message.tool_calls:
            run.path.append(call.function.name)
            result = tool(call.function.name, call.function.arguments)
            messages.append({"role": "tool", "tool_call_id": call.id, "content": result})
    return run
