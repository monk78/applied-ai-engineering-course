import json
import sys
from pathlib import Path

from cosine import cosine
from embed import embed

papers = json.loads(Path("papers.json").read_text())
vectors = embed([f"{paper['title']}: {paper['summary']}" for paper in papers])
query = embed([sys.argv[1]], kind="query")[0]

scored = [
    (cosine(query, vector), paper["title"])
    for paper, vector in zip(papers, vectors, strict=True)
]
for score, title in sorted(scored, reverse=True)[:3]:
    print(f"{score:.2f}  {title}")
