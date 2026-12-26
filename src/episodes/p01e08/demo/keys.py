import json

titles = {2014: "Adam"}
copy = json.loads(json.dumps(titles))
print(copy[2014])
