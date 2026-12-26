from llm import client
from settings import settings


def ask(question: str) -> str:
    response = client.chat.completions.create(
        model=settings.llm_model,
        messages=[
            {"role": "system", "content": "Answer in one short sentence, without emojis."},
            {"role": "user", "content": question},
        ],
    )
    return response.choices[0].message.content


print(ask("My name is Anna."))
print(ask("What is my name?"))
