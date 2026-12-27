from openai import OpenAI

from settings import settings

client = OpenAI(
    base_url=settings.llm_base_url,
    api_key=settings.llm_api_key.get_secret_value(),
    max_retries=0,
)
response = client.chat.completions.create(
    model=settings.llm_model,
    messages=[{"role": "user", "content": "busy"}],
)
print(response.choices[0].message.content)
