import httpx

response = httpx.get("https://pypi.org/pypi/fastapii/json")
response.raise_for_status()
data = response.json()
print(data["info"]["summary"])
