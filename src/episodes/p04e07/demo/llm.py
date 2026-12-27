from openai import OpenAI

from settings import settings

client = OpenAI(
    base_url=settings.llm_base_url,
    api_key=settings.llm_api_key.get_secret_value(),
    timeout=20,
    max_retries=4,
)
