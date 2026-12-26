from dataclasses import dataclass, field

from research_assistant.models import Paper


@dataclass
class Author:
    name: str
    papers: list[Paper] = field(default_factory=list)

    def total_pages(self):
        return sum(paper.pages for paper in self.papers)


ada = Author("Ada")
ada.papers.append(Paper("First paper", 10))
ada.papers.append(Paper("Second paper", 8))
print(ada.total_pages())
