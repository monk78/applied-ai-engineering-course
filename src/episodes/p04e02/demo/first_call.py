from openai import OpenAI

from settings import settings

client = OpenAI(
    base_url=settings.llm_base_url,
    api_key=settings.llm_api_key.get_secret_value(),
)

response = client.chat.completions.create(
    model=settings.llm_model,
    messages=[
        {"role": "system", "content": "You explain things to children. One short sentence, no emojis."},
        {"role": "user", "content": "What is a library?"},
    ],
)

print(response.choices[0].message.content)
