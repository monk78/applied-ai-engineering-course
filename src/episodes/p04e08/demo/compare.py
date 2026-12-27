import sys
from pathlib import Path
from time import perf_counter

from cases import CASES
from llm import client

RULES = "Answer only from this text. If it isn't in the text, say: I don't know."
SYSTEM = f"{RULES}\n\n{Path('paper.txt').read_text()}"


def ask(model: str, question: str) -> str:
    messages = [{"role": "system", "content": SYSTEM}, {"role": "user", "content": question}]
    response = client.chat.completions.create(model=model, messages=messages, temperature=0)
    return response.choices[0].message.content.strip()


def test(model: str, cases: list) -> None:
    ask(model, "Hello")  # loads the model
    start = perf_counter()
    passed = 0
    for question, check in cases:
        answer = ask(model, question)
        if check(answer):
            passed += 1
        else:
            print(f"  wrong: {question}\n         {answer[:80]!r}")
    seconds = (perf_counter() - start) / len(cases)
    print(f"{model:18} {passed} of {len(cases)} correct, {seconds:.1f} s per answer")


if __name__ == "__main__":
    for model in sys.argv[1:]:
        test(model, CASES)
