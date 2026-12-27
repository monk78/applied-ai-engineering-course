from openai import OpenAI

from assistant.settings import settings

client = OpenAI(base_url=settings.model_url, api_key=settings.model_key.get_secret_value())


def embed(texts: list[str], kind: str = "document") -> list[list[float]]:
    prefixed = [f"search_{kind}: {text}" for text in texts]
    response = client.embeddings.create(model=settings.embedding_model, input=prefixed)
    return [item.embedding for item in response.data]


def ask(prompt: str, max_tokens: int = 250) -> str:
    response = client.chat.completions.create(
        model=settings.chat_model,
        temperature=0,
        max_tokens=max_tokens,
        messages=[{"role": "user", "content": prompt}],
    )
    return (response.choices[0].message.content or "").strip()
