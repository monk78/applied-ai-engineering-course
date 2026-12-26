from math import exp

import httpx

URL = "http://localhost:11434/api/generate"


def next_tokens(text: str) -> dict[str, float]:
    """The ten likeliest next tokens, each with its probability."""
    question = {
        "model": "qwen3:4b-instruct",
        "prompt": text,
        "raw": True,
        "stream": False,
        "logprobs": True,
        "top_logprobs": 10,
        "options": {"num_predict": 1},
    }
    answer = httpx.post(URL, json=question, timeout=120).json()
    top = answer["logprobs"][0]["top_logprobs"]
    return {item["token"]: exp(item["logprob"]) for item in top}
