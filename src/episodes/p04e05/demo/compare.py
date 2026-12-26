import asyncio
from time import perf_counter

from llm import client
from settings import settings


async def main() -> None:
    start = perf_counter()
    first = None
    stream = await client.chat.completions.create(
        model=settings.llm_model,
        messages=[{"role": "user", "content": "Why do libraries exist? Two sentences."}],
        stream=True,
    )
    async for chunk in stream:
        text = chunk.choices[0].delta.content or ""
        first = first or perf_counter() - start
        print(text, end="", flush=True)
    print(f"\n\nFirst token: {first:.1f} s")
    print(f"Finished:    {perf_counter() - start:.1f} s")


asyncio.run(main())
