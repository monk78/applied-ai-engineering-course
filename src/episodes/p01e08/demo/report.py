def average(numbers):
    return sum(numbers) / len(numbers)


def report(papers):
    pages = [paper["pages"] for paper in papers]
    print("Average pages:", average(pages))


report([])
