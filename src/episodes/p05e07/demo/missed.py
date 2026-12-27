from hybrid import hybrid
from recall import QUESTIONS

for item in QUESTIONS:
    chunks = hybrid(item["question"], 4)
    if not any(item["evidence"] in chunk.text for chunk in chunks):
        print("missed:", item["question"])
