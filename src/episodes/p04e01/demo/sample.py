import random
import sys

from model import next_tokens


def pick(options: dict[str, float], temperature: float) -> str:
    weights = [p ** (1 / temperature) for p in options.values()]
    return random.choices(list(options), weights)[0]


temperature = float(sys.argv[1])
random.seed(7)

for _ in range(3):
    text = "My favourite library is"
    for _ in range(9):
        text += pick(next_tokens(text), temperature)
    print(text)
