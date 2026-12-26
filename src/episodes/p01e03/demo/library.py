papers = [
    {"title": "Attention Is All You Need", "year": 2017},
    {"title": "Deep Residual Learning", "year": 2015},
    {"title": "Adam", "year": 2014},
]

recent = []
for paper in papers:
    if paper["year"] >= 2015:
        recent.append(paper["title"])

print(f"{len(recent)} of {len(papers)}: {recent}")
