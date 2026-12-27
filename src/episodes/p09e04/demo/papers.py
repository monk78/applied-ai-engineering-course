from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

PAPERS = {
    "nap": ("sleep-lab", "A nap of 20 minutes helped the memory of 40 students."),
    "coffee": ("sleep-lab", "Coffee after 5 pm: 60 people slept 41 minutes less."),
    "light": ("sleep-lab", "Blue light in the evening made 25 people fall asleep later."),
    "holidays": ("everybody", "Everybody has 30 days of vacation."),
    "raises-2027": ("management", "In 2027, Lena gets a raise of 9 percent."),
}


def embed(text: str) -> list[float]:
    return client.embeddings.create(model="nomic-embed-text", input=text).data[0].embedding


VECTORS = {name: embed(f"search_document: {text}") for name, (_, text) in PAPERS.items()}


def search(question: str, teams: list[str]) -> list[str]:
    wanted = embed(f"search_query: {question}")
    mine = [name for name, (team, _) in PAPERS.items() if team in teams]
    mine.sort(key=lambda name: -sum(a * b for a, b in zip(wanted, VECTORS[name])))
    return [f"[{name}] {PAPERS[name][1]}" for name in mine[:2]]
