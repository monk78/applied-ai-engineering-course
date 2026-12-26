import json

text = '{"title": "Adam", "pages": "15"}'
pages: int = json.loads(text)["pages"]
print(pages * 2)
