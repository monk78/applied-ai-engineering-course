papers = [
    {"title": "Attention Is All You Need", "pages": 15},
    {"title": "Deep Residual Learning", "pages": 12},
    {"title": "Adam", "pages": 15},
]

total = 0
for paper in papers:
    total = total + paper["pages"]

print(f"Total: {total} pages")
