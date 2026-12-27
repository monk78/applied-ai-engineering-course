from collections.abc import Iterator
from dataclasses import dataclass

from openai import OpenAI

from assistant.settings import settings

client = OpenAI(base_url=settings.model_url, api_key=settings.model_key.get_secret_value())


@dataclass
class Usage:
    input_tokens: int = 0
    output_tokens: int = 0

    @property
    def dollars(self) -> float:
        return (
            self.input_tokens * settings.input_price + self.output_tokens * settings.output_price
        ) / 1_000_000


def embed(texts: list[str], kind: str = "document") -> list[list[float]]:
    prefixed = [f"search_{kind}: {text}" for text in texts]
    response = client.embeddings.create(model=settings.embedding_model, input=prefixed)
    return [item.embedding for item in response.data]


def stream(rules: str, prompt: str, usage: Usage) -> Iterator[str]:
    chunks = client.chat.completions.create(
        model=settings.chat_model,
        temperature=0,
        max_tokens=200,
        stream=True,
        stream_options={"include_usage": True},
        messages=[{"role": "system", "content": rules}, {"role": "user", "content": prompt}],
    )
    for chunk in chunks:
        if chunk.usage:
            usage.input_tokens = chunk.usage.prompt_tokens
            usage.output_tokens = chunk.usage.completion_tokens
        if chunk.choices and chunk.choices[0].delta.content:
            yield chunk.choices[0].delta.content
