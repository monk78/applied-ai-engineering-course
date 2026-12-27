import sys

import httpx

OLLAMA = "http://localhost:11434/api"


def answer(model: str, prompt: str) -> dict:
    options = {"temperature": 0, "num_predict": 60}
    body = {"model": model, "prompt": prompt, "stream": False, "options": options}
    return httpx.post(f"{OLLAMA}/generate", json=body, timeout=300).json()


def memory(model: str) -> float:
    loaded = httpx.get(f"{OLLAMA}/ps").json()["models"]
    return next(m["size"] for m in loaded if m["name"] == model) / 1e9


for model in sys.argv[1:]:
    answer(model, "Hello")  # loads the model
    result = answer(model, "What is a museum?")
    speed = result["eval_count"] / result["eval_duration"] * 1e9
    print(f"{model:12} {memory(model):.1f} GB of memory, {speed:4.1f} tokens per second")
    httpx.post(f"{OLLAMA}/generate", json={"model": model, "keep_alive": 0})  # unload
