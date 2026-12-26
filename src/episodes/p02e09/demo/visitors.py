import asyncio
import sys
import time

import httpx


async def main(path, visitors=10):
    async with httpx.AsyncClient(base_url="http://localhost:8000", timeout=60) as client:
        start = time.perf_counter()
        await asyncio.gather(*[client.get(path) for _ in range(visitors)])
        print(f"{visitors} visitors, {time.perf_counter() - start:.1f} seconds")


asyncio.run(main(sys.argv[1], *map(int, sys.argv[2:])))
