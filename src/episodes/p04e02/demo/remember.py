from llm import client
from settings import settings

messages = [{"role": "system", "content": "Answer in one short sentence, without emojis."}]


def ask(question: str) -> str:
    messages.append({"role": "user", "content": question})
    response = client.chat.completions.create(model=settings.llm_model, messages=messages)
    answer = response.choices[0].message.content
    messages.append({"role": "assistant", "content": answer})
    return answer


print(ask("My name is Anna."))
print(ask("What is my name?"))
