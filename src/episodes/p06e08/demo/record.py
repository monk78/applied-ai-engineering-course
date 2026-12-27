import json
import sys
from pathlib import Path

from openai.types.chat import ChatCompletionMessage

from agent import ask, ask_model

name, question = sys.argv[1:]
replies: list[dict] = []


def recorder(messages: list) -> ChatCompletionMessage:
    message = ask_model(messages)
    replies.append(message.model_dump(exclude_none=True))
    return message


run = ask(question, model=recorder)
Path(f"{name}.json").write_text(json.dumps(replies, indent=2))
print(len(replies), "replies saved:", " -> ".join(run.path))
