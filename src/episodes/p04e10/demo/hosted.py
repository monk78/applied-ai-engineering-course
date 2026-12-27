from openai import OpenAI, OpenAIError

from llm import Answer, LLMError


class HostedLLM:
    def __init__(self, url: str, key: str, model: str) -> None:
        self.client = OpenAI(base_url=url, api_key=key, timeout=20)
        self.model = model

    def answer(self, rules: str, question: str) -> Answer:
        messages = [{"role": "system", "content": rules}, {"role": "user", "content": question}]
        try:
            response = self.client.chat.completions.create(model=self.model, messages=messages)
        except OpenAIError as error:
            raise LLMError(str(error)) from error
        text = response.choices[0].message.content
        return Answer(text, response.usage.total_tokens, self.model)
