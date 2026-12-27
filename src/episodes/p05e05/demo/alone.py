import sys

from rag import MODEL, client

response = client.chat.completions.create(
    model=MODEL,
    temperature=0,
    messages=[
        {"role": "system", "content": "Answer in one or two sentences."},
        {"role": "user", "content": sys.argv[1]},
    ],
)
print(response.choices[0].message.content)
