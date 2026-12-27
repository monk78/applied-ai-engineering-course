import httpx

from llm import Answer, LLMError


class OllamaLLM:
    def __init__(self, model: str, url: str = "http://localhost:11434") -> None:
        self.client = httpx.Client(base_url=url, timeout=120)
        self.model = model

    def answer(self, rules: str, question: str) -> Answer:
        body = {"model": self.model, "system": rules, "prompt": question, "stream": False}
        try:
            response = self.client.post("/api/generate", json=body).raise_for_status()
        except httpx.HTTPError as error:
            raise LLMError(str(error)) from error
        data = response.json()
        tokens = data["prompt_eval_count"] + data["eval_count"]
        return Answer(data["response"], tokens, self.model)
