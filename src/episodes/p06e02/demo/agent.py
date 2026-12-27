import sys

from llm import MODEL, client
from tools import TOOLS, run_tool

RULES = """You are a research assistant. For facts, always use your tools first.
If a tool returns an error, don't answer yet. Call the tool again with a better value.
Answer in one or two sentences."""
MAX_STEPS = 6
MAX_TOKENS = 20_000


def ask(question: str) -> str:
    messages = [
        {"role": "system", "content": RULES},
        {"role": "user", "content": question},
    ]
    seen: set[tuple[str, str]] = set()
    tokens = 0
    for _ in range(MAX_STEPS):
        response = client.chat.completions.create(
            model=MODEL, temperature=0, messages=messages, tools=TOOLS
        )
        tokens += response.usage.total_tokens
        message = response.choices[0].message
        if not message.tool_calls:
            return message.content
        if tokens > MAX_TOKENS:
            return "I stopped: too many tokens."
        messages.append(message)
        for call in message.tool_calls:
            name, arguments = call.function.name, call.function.arguments
            print("->", name, arguments)
            if (name, arguments) in seen:
                return "I stopped: the same call twice."
            seen.add((name, arguments))
            result = run_tool(name, arguments)
            print("  ", result[:90].replace("\n", " "))
            messages.append({"role": "tool", "tool_call_id": call.id, "content": result})
    return "I stopped: too many steps."


if __name__ == "__main__":
    print(ask(sys.argv[1]))
