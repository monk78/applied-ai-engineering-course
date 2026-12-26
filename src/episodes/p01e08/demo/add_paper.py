from research_assistant.storage import load, save

papers = load("library.json")
papers.append({"title": "Adam", "pages": 15})
save(papers, "library.json")
print("Papers in the library:", len(papers))
