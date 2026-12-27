from collections.abc import Iterator

from openai import OpenAI

from assistant.secret_store import read_secret
from assistant.settings import settings

client = OpenAI(
    base_url=settings.model_url,
    api_key=lambda: read_secret("assistant")["model_key"],
)


def embed(texts: list[str], kind: str = "document") -> list[list[float]]:
    prefixed = [f"search_{kind}: {text}" for text in texts]
    response = client.embeddings.create(model=settings.embedding_model, input=prefixed)
    return [item.embedding for item in response.data]


def stream(rules: str, prompt: str) -> Iterator[str]:
    chunks = client.chat.completions.create(
        model=settings.chat_model,
        temperature=0,
        stream=True,
        messages=[{"role": "system", "content": rules}, {"role": "user", "content": prompt}],
    )
    for chunk in chunks:
        if chunk.choices and chunk.choices[0].delta.content:
            yield chunk.choices[0].delta.content
