def long_titles(papers, limit):
    for paper in papers:
        if paper["pages"] > limit:
            yield paper["title"]


papers = [
    {"title": "Adam", "pages": 15},
    {"title": "Deep Residual Learning", "pages": 12},
]
titles = [p["title"] for p in papers if p["pages"] > 12]
print(titles)
print(list(long_titles(papers, 12)))
