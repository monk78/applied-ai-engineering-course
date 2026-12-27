import sys

from hybrid import hybrid
from rerank import rerank
from search import by_meaning, by_words

kind, question = sys.argv[1], sys.argv[2]
results = {
    "meaning": lambda: by_meaning(question, 4),
    "words": lambda: by_words(question, 4),
    "hybrid": lambda: hybrid(question),
    "rerank": lambda: rerank(question, hybrid(question)),
}[kind]()
for place, chunk in enumerate(results, start=1):
    print(f"{place}. {chunk.paper:9} {chunk.text[:60]}...")
