from llm import client
from settings import settings

response = client.chat.completions.create(
    model=settings.llm_model,
    messages=[{"role": "user", "content": "Which papers in my library are still unread?"}],
    temperature=0,
    max_tokens=80,
)
print(response.choices[0].message.content)
