from typing import TypedDict

from hybrid import hybrid
from llm import MODEL, client


class State(TypedDict):
    question: str
    query: str
    tries: int
    evidence: str
    useful: bool
    answer: str


def ask(prompt: str) -> str:
    messages = [{"role": "user", "content": prompt}]
    response = client.chat.completions.create(
        model=MODEL, temperature=0, max_tokens=120, messages=messages
    )
    return response.choices[0].message.content.strip()


def search(state: State) -> dict:
    chunks = hybrid(state["query"], 2)
    evidence = "\n\n".join(f"{chunk.paper}: {chunk.text}" for chunk in chunks)
    return {"evidence": evidence, "tries": state["tries"] + 1}


def grade(state: State) -> dict:
    reply = ask(f"""{state["evidence"]}

Question: {state["question"]}
Does the text above answer this question? Reply with yes or no.""")
    return {"useful": reply.lower().startswith("yes")}


def rewrite(state: State) -> dict:
    query = ask(f"""We search in papers about Python libraries. This search found nothing useful:
{state["query"]}
Write one better search with the words that a scientist would use. Only the search.""")
    return {"query": query}


def answer(state: State) -> dict:
    prompt = f"{state['evidence']}\n\nAnswer in one sentence: {state['question']}"
    return {"answer": ask(prompt)}


def give_up(state: State) -> dict:
    return {"answer": f"I found nothing about this, after {state['tries']} searches."}
