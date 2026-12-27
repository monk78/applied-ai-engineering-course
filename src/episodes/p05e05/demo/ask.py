import sys

from rag import answer

text, sources = answer(sys.argv[1])
print(text)
for number, source in enumerate(sources, start=1):
    print(f"[{number}] {source.paper}, {source.section}, page {source.page}")
