import httpx


def summary(package: str) -> str | None:
    response = httpx.get(f"https://pypi.org/pypi/{package}/json")
    if response.status_code == 404:
        return None
    response.raise_for_status()
    return response.json()["info"]["summary"]


print(summary("httpx"))
print(summary("no-such-package-93"))
