import re
import sys

from rag import answer

text, sources = answer(sys.argv[1])
cited = {int(number) for number in re.findall(r"\[(\d+)\]", text)}

print(text)
for number, source in enumerate(sources, start=1):
    if number in cited:
        print(f"[{number}] {source.paper}, {source.section}, page {source.page}")
if any(number not in range(1, len(sources) + 1) for number in cited):
    print("Warning: a source that doesn't exist")
