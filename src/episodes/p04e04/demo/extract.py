import sys
from pathlib import Path

from facts import PaperFacts
from llm import client
from settings import settings

RULES = "Extract the facts from the paper. Use only what it says."


def extract(text: str) -> PaperFacts:
    completion = client.chat.completions.parse(
        model=settings.llm_model,
        messages=[
            {"role": "system", "content": RULES},
            {"role": "user", "content": f"<paper>\n{text}\n</paper>"},
        ],
        response_format=PaperFacts,
        temperature=0,
    )
    return completion.choices[0].message.parsed


if __name__ == "__main__":
    facts = extract(Path(f"papers/{sys.argv[1]}.txt").read_text())
    print(facts.model_dump_json(indent=2))
