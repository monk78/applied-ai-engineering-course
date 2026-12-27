from time import perf_counter

from openai import APITimeoutError, OpenAI

from settings import settings

client = OpenAI(
    base_url=settings.llm_base_url,
    api_key=settings.llm_api_key.get_secret_value(),
    timeout=3,
    max_retries=0,
)
start = perf_counter()
try:
    client.chat.completions.create(
        model=settings.llm_model,
        messages=[{"role": "user", "content": "slow"}],
    )
except APITimeoutError:
    print(f"Gave up after {perf_counter() - start:.1f} s")
