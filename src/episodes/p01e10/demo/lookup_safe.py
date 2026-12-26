from research_assistant.models import Paper, find

papers = [Paper("Adam", 15)]
paper = find(papers, "BERT")
if paper is None:
    print("Not in the library")
else:
    print(paper.pages)
