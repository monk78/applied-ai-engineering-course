from judge import is_faithful
from rag import answer
from recall import QUESTIONS

faithful = 0
for item in QUESTIONS[:6]:
    text, sources = answer(item["question"])
    good, _ = is_faithful(text, sources)
    faithful += good
    print("ok " if good else "BAD", text[:90])
print(f"faithful: {faithful} of 6")
