from openai import AsyncOpenAI

from settings import settings

client = AsyncOpenAI(
    base_url=settings.llm_base_url,
    api_key=settings.llm_api_key.get_secret_value(),
)
