import sys
import uuid

import httpx

URL = "http://localhost:9000/papers"
headers = {"Idempotency-Key": str(uuid.uuid4())} if "--key" in sys.argv else {}

for attempt in range(3):
    try:
        httpx.post(URL, json={"title": "LoRA"}, headers=headers, timeout=2)
        break
    except httpx.TimeoutException:
        print("No answer. Did it work? Try again")

print(httpx.get(URL).json())
