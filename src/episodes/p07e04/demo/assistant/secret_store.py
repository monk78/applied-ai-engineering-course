import httpx

from assistant.settings import settings

store = httpx.Client(
    base_url=settings.store_url,
    headers={"X-Vault-Token": settings.token_file.read_text().strip()},
)


def read_secret(name: str) -> dict[str, str]:
    response = store.get(f"/v1/secret/data/{name}")
    response.raise_for_status()
    return response.json()["data"]["data"]


def write_secret(name: str, values: dict[str, str]) -> None:
    response = store.post(f"/v1/secret/data/{name}", json={"data": values})
    response.raise_for_status()
