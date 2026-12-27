import sys

from llm import MODEL, client
from tools import search_papers

question = sys.argv[1]
print("-> search_papers", question)
sources = search_papers(question)
response = client.chat.completions.create(
    model=MODEL,
    temperature=0,
    messages=[
        {"role": "system", "content": "Answer in one or two sentences from the sources."},
        {"role": "user", "content": f"{sources}\n\nQuestion: {question}"},
    ],
)
print(response.choices[0].message.content)
print("model calls: 1")
