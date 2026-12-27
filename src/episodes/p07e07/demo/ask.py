import sys

import httpx

for question in sys.argv[1:]:
    answer = httpx.post(
        "http://localhost:8000/questions", json={"text": question}, timeout=120
    )
    print(answer.text.splitlines()[0])
