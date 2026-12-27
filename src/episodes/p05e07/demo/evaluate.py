from judge import is_faithful
from rag import answer
from recall import QUESTIONS

faithful = answers = 0
for item in QUESTIONS[:6]:
    text, sources = answer(item["question"])
    if text.startswith("I can't"):
        print("no answer:", item["question"])
        continue
    good, _ = is_faithful(text, sources)
    print("ok:       " if good else "BAD:      ", text[:80])
    answers += 1
    faithful += good
print(f"{faithful} of {answers} answers are faithful")
