from judge import is_faithful
from rag import answer
from recall import QUESTIONS

text, sources = answer(QUESTIONS[1]["question"])
print("Answer:", text)
print("Judge: ", is_faithful(text, sources)[1])
print("Source:", next(line for line in sources.split(". ") if "scikit" in line))
