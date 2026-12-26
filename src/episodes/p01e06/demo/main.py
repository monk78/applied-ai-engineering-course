from research_assistant.library import papers
from research_assistant.timing import advice, reading_time


def main():
    for paper in papers:
        title = paper["title"]
        minutes = reading_time(paper["pages"])
        print(f"{title}: {minutes} min. {advice(minutes)}")


if __name__ == "__main__":
    main()
