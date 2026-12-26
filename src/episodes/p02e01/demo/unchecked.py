import httpx

response = httpx.get("https://pypi.org/pypi/fastapii/json")
data = response.json()
print(data["info"]["summary"])
