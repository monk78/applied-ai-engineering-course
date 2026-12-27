import asyncio
import json
import os
import sys

import httpx2
from mcp import Client
from mcp.client.streamable_http import streamable_http_client
from openai import OpenAI

llm = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
RULES = (
    "You help people at work. First use a tool that fits. Then answer in one short sentence, "
    "only from its result. If the result doesn't answer the question, say: I can't find that."
)


async def main(url: str, question: str) -> None:
    login = {"Authorization": f"Bearer {os.environ.get('TOKEN', '')}"}
    transport = streamable_http_client(url, http_client=httpx2.AsyncClient(headers=login))
    async with Client(transport) as server:
        tools = [
            {"type": "function", "function": {
                "name": tool.name, "description": tool.description, "parameters": tool.input_schema,
            }}
            for tool in (await server.list_tools()).tools
        ]
        messages = [{"role": "system", "content": RULES}, {"role": "user", "content": question}]
        while True:
            reply = llm.chat.completions.create(
                model="qwen3:4b-instruct", messages=messages, tools=tools, temperature=0,
            ).choices[0].message
            if not reply.tool_calls:
                return print(reply.content)
            messages.append(reply)
            for call in reply.tool_calls:
                print(f"-> {call.function.name} {call.function.arguments}")
                result = await server.call_tool(call.function.name, json.loads(call.function.arguments))
                text = "\n".join(part.text for part in result.content)
                messages.append({"role": "tool", "tool_call_id": call.id, "content": text})


if __name__ == "__main__":
    asyncio.run(main(*sys.argv[1:]))
