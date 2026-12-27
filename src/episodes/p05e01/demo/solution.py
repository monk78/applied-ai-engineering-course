import json
from pathlib import Path

from cosine import cosine
from embed import embed

papers = json.loads(Path("papers.json").read_text())
vectors = embed([f"{paper['title']}: {paper['summary']}" for paper in papers])

mine = next(i for i, paper in enumerate(papers) if paper["title"] == "LoRA")
others = [
    (cosine(vectors[mine], vector), papers[i]["title"])
    for i, vector in enumerate(vectors)
    if i != mine
]
score, title = max(others)
print(f"Most similar to LoRA: {title} ({score:.2f})")
