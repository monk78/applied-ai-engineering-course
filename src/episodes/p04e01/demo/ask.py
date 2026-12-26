import httpx

URL = "http://localhost:11434/api/generate"
QUESTION = """Who wrote the paper "Fast, Consistent Tokenization
of Natural Language Text"? Only the names."""

question = {"model": "qwen3:4b-instruct", "prompt": QUESTION, "stream": False}
print(httpx.post(URL, json=question, timeout=120).json()["response"])
