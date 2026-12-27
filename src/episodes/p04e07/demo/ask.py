import sys
from time import perf_counter

from llm import client
from settings import settings

start = perf_counter()
try:
    response = client.chat.completions.create(
        model=settings.llm_model,
        messages=[{"role": "user", "content": sys.argv[1]}],
    )
    print(response.choices[0].message.content)
except Exception as error:
    print(f"{type(error).__name__}: {error}")
print(f"{perf_counter() - start:.1f} s")
