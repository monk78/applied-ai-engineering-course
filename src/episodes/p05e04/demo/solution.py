import sys

from embed import embed
from paper import load

question, max_words = sys.argv[1], int(sys.argv[2])
chunks = load("seaborn.pdf", max_words)
query = embed([question], kind="query")[0]
vectors = embed([f"{chunk.section}: {chunk.text}" for chunk in chunks])

results = []
for chunk, vector in zip(chunks, vectors, strict=True):
    score = sum(a * b for a, b in zip(query, vector))
    results.append((score, chunk.section, chunk.text))
for score, section, text in sorted(results, reverse=True)[:3]:
    print(f"{score:.2f}  {section}: {text[:50]}...")
