import sys

from llm import client
from settings import settings
from danger_tools import TOOLS, run

CHANGES = {"delete_paper"}


def ask(question: str) -> str:
    messages = [{"role": "user", "content": question}]
    for _ in range(5):
        response = client.chat.completions.create(
            model=settings.llm_model, messages=messages, tools=TOOLS, temperature=0
        )
        message = response.choices[0].message
        if not message.tool_calls:
            return message.content
        messages.append(message)
        for call in message.tool_calls:
            print("->", call.function.name, call.function.arguments)
            if call.function.name in CHANGES and input("Do it? (y/n) ") != "y":
                result = "The user said no."
            else:
                result = run(call.function.name, call.function.arguments)
            messages.append({"role": "tool", "tool_call_id": call.id, "content": result})
    return "I couldn't finish this."


if __name__ == "__main__":
    print(ask(sys.argv[1]))
