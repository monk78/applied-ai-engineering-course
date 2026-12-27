import random
import time

from openai import APIConnectionError, APIStatusError, OpenAI

from settings import settings

client = OpenAI(
    base_url=settings.llm_base_url,
    api_key=settings.llm_api_key.get_secret_value(),
    timeout=20,
    max_retries=0,
)


def worth_a_retry(error: Exception) -> bool:
    if isinstance(error, APIStatusError):
        return error.status_code == 429 or error.status_code >= 500
    return True  # no connection, or a timeout


def asked_wait(error: Exception) -> float:
    if isinstance(error, APIStatusError):
        return float(error.response.headers.get("Retry-After", 0))
    return 0


def ask(question: str, attempts: int = 5) -> str:
    for attempt in range(attempts):
        try:
            response = client.chat.completions.create(
                model=settings.llm_model, messages=[{"role": "user", "content": question}]
            )
            return response.choices[0].message.content
        except (APIConnectionError, APIStatusError) as error:
            if attempt == attempts - 1 or not worth_a_retry(error):
                raise
            wait = asked_wait(error) or 2**attempt * random.uniform(0.5, 1)
            print(f"{type(error).__name__}, next try in {wait:.1f} s")
            time.sleep(wait)


if __name__ == "__main__":
    print(ask("busy"))
