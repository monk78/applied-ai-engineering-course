from research_assistant.models import Paper, find

papers = [Paper("Adam", 15)]
paper = find(papers, "BERT")
print(paper.pages)
