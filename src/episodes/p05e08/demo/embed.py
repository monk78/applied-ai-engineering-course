from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
MODEL = "nomic-embed-text"


def embed(texts: list[str], kind: str = "document") -> list[list[float]]:
    # This model wants to know if a text is a document or a query
    prefixed = [f"search_{kind}: {text}" for text in texts]
    response = client.embeddings.create(model=MODEL, input=prefixed)
    return [item.embedding for item in response.data]
