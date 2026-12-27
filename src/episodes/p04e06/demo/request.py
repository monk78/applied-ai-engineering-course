from llm import client
from settings import settings
from tools import TOOLS

response = client.chat.completions.create(
    model=settings.llm_model,
    messages=[{"role": "user", "content": "Which papers in my library are still unread?"}],
    tools=TOOLS,
    temperature=0,
)
choice = response.choices[0]
print("Finish reason:", choice.finish_reason)
print("Content:", repr(choice.message.content))
print("Tool:", choice.message.tool_calls[0].function.name)
print("Arguments:", choice.message.tool_calls[0].function.arguments)
