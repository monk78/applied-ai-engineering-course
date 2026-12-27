import sys

from llm import MODEL, client
from tools import TOOLS, SearchPapers, search_papers

RULES = """You are a research assistant. For facts about software, always search the papers
first, one search for each topic. Then answer in one or two sentences."""
messages = [
    {"role": "system", "content": RULES},
    {"role": "user", "content": sys.argv[1]},
]
tokens = 0
for calls in range(1, 6):
    response = client.chat.completions.create(
        model=MODEL, temperature=0, messages=messages, tools=TOOLS
    )
    tokens += response.usage.total_tokens
    message = response.choices[0].message
    if not message.tool_calls:
        print(message.content)
        break
    messages.append(message)
    for call in message.tool_calls:
        query = SearchPapers.model_validate_json(call.function.arguments).query
        print("-> search_papers", query)
        result = {"role": "tool", "tool_call_id": call.id, "content": search_papers(query)}
        messages.append(result)
print(f"{calls} model calls, {tokens} tokens")
