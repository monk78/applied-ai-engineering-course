from llm import client
from settings import settings

response = client.chat.completions.create(
    model=settings.llm_model,
    messages=[{"role": "user", "content": "Explain what a library is."}],
    max_tokens=20,
)

print(response.choices[0].message.content)
print("Finish reason:", response.choices[0].finish_reason)
