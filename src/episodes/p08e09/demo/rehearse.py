import tomllib
from pathlib import Path
from time import perf_counter

from assistant import ask

for step in tomllib.loads(Path("demo.toml").read_text())["step"]:
    start = perf_counter()
    answer = ask(step["question"])
    seconds = perf_counter() - start
    result = "ok" if step["expect"] in answer else "NOT AS PLANNED"
    print(f"{result}, {seconds:.0f} seconds: {step['question']}\n  {answer}\n")
