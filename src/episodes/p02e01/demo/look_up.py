import httpx

response = httpx.get("https://pypi.org/pypi/fastapi/json")

print(response.status_code)
print(response.headers["content-type"])

data = response.json()
print(data["info"]["name"], data["info"]["license_expression"])
print(data["info"]["summary"])
