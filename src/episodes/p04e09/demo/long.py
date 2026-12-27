import sys
from pathlib import Path

from openai import BadRequestError

from llm import client

papers = Path("paper.txt").read_text() * 8  # as long as eight papers

try:
    response = client.chat.completions.create(
        model=sys.argv[1],
        messages=[{"role": "user", "content": f"{papers}\n\nWho is the first author?"}],
    )
    print(response.choices[0].message.content)
except BadRequestError as error:
    print(error.body["message"])
