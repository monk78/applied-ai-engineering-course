from time import monotonic

from assistant.llm import Usage, stream
from assistant.parse import parse

PAPER = "\n".join(section.text for section in parse("papers/seaborn.pdf"))[:5000]
QUESTIONS = ["What is it built on?", "Who wrote it?", "What are error bars for?"]


def wait(prompt: str) -> float:
    start = monotonic()
    next(stream("Answer in one sentence.", prompt, Usage()))
    return monotonic() - start


for question in QUESTIONS:
    print(f"question first  {wait(f'Question: {question}\n\nPaper: {PAPER}'):5.1f} s")
for question in QUESTIONS:
    print(f"paper first     {wait(f'Paper: {PAPER}\n\nQuestion: {question}'):5.1f} s")
