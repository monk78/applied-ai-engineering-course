def total_pages(papers):
    total = 0
    for paper in papers:
        total = total + paper["pages"]
    return total


def average_pages(papers):
    return total_pages(papers) / len(papers)


papers = [{"pages": 15}, {"pages": 12}, {"pages": 15}]
print(total_pages(papers))
print(average_pages(papers))
