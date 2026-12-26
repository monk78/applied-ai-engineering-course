from pathlib import Path

from openai import LengthFinishReasonError

from facts import PaperFacts
from llm import client
from settings import settings

text = Path("papers/tokenizers.txt").read_text()

try:
    client.chat.completions.parse(
        model=settings.llm_model,
        messages=[{"role": "user", "content": f"Extract the facts.\n\n{text}"}],
        response_format=PaperFacts,
        max_tokens=30,
    )
except LengthFinishReasonError as error:
    print("Not finished:", error.completion.choices[0].message.content)
