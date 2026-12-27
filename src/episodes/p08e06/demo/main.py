from papers import papers
from settings import settings

print(f"Assistant for {settings.name}")
print(f"  papers from {settings.papers}: {', '.join(papers.names())}")
print(f"  model at {settings.model_url}")
