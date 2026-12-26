from statistics import mean


def average_pages(papers):
    return mean(paper["pages"] for paper in papers)


if __name__ == "__main__":
    print(average_pages([{"pages": 10}, {"pages": 20}]))
