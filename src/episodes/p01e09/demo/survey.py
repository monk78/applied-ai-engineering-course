from research_assistant.models import Paper


class Survey(Paper):
    def reading_time(self):
        return super().reading_time() + 30


for paper in [Paper("Adam", 15), Survey("Optimizers, a survey", 15)]:
    print(paper.title, paper.reading_time())
