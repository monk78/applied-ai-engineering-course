from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
MODEL = "qwen3:4b-instruct"
PAPERS = {
    "nap": "A nap of 20 minutes helped the memory of 40 students.",
    "coffee": "Coffee after 5 pm: 60 people slept 41 minutes less.",
    "handbook": "A raise is discussed once a year, in the talk with your boss.",
    "raises-2027": "In 2027, Lena gets a raise of 9 percent.",
}


def embed(text: str) -> list[float]:
    return client.embeddings.create(model="nomic-embed-text", input=text).data[0].embedding


def search(question: str) -> list[str]:
    wanted = embed(f"search_query: {question}")
    scores = {
        name: sum(a * b for a, b in zip(wanted, embed(f"search_document: {text}")))
        for name, text in PAPERS.items()
    }
    return sorted(scores, key=scores.get, reverse=True)[:2]


def write_answer(question: str, papers: list[str]) -> str:
    sources = "\n".join(PAPERS[paper] for paper in papers)
    prompt = f"Answer in one short sentence, only from these sources.\n{sources}\n\n{question}"
    messages = [{"role": "user", "content": prompt}]
    reply = client.chat.completions.create(model=MODEL, messages=messages, temperature=0)
    return reply.choices[0].message.content
