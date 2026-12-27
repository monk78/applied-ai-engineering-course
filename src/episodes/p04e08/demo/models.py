import httpx

for model in httpx.get("http://localhost:11434/api/tags").json()["models"]:
    parameters = model["details"]["parameter_size"]
    print(f"{model['name']:18} {parameters}  {model['size'] / 1e9:.1f} GB")
