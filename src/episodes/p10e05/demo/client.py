"""Asks a question, approves the plan, and shows every step with its time."""

import json
import sys
import time

import httpx

token, question = sys.argv[1:]
api = httpx.Client(
    base_url="http://localhost:8000", headers={"Authorization": f"Bearer {token}"}, timeout=300
)
started = time.monotonic()


def show(text: str) -> None:
    print(f"{time.monotonic() - started:5.1f} s  {text}", flush=True)


research = api.post("/research", json={"question": question}).json()
for line in research["plan"]:
    show(f"plan: {line}")

url = f"/research/{research['id']}/approve"
with api.stream("POST", url, json={"plan": research["plan"]}) as response:
    for line in response.iter_lines():
        step = json.loads(line)
        for finding in step.get("findings", []):
            show(f"note: {finding['source']}")
        if "report" in step:
            show(f"report:\n{step['report']}")
