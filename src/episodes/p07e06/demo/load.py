import sys
import time
from collections import Counter
from concurrent.futures import ThreadPoolExecutor

import httpx

end = time.monotonic() + float(sys.argv[1])


def visitor(_: int) -> Counter:
    seen = Counter()
    with httpx.Client(base_url="http://localhost:8080", timeout=5) as client:
        while time.monotonic() < end:
            try:
                answer = client.get("/api/version").raise_for_status().json()
                seen[f"{answer['version']} from {answer['instance']}"] += 1
            except httpx.HTTPError:
                seen["FAILED"] += 1
            time.sleep(0.1)
    return seen


with ThreadPoolExecutor(5) as pool:
    total = sum(pool.map(visitor, range(5)), Counter())
for name, count in sorted(total.items()):
    print(f"{count:5}  {name}")
