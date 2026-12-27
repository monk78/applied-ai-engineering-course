from cosine import cosine
from embed import embed

dog, puppy, stocks = embed(
    [
        "The dog sleeps on the sofa.",
        "A puppy is napping on the couch.",
        "The stock market fell today.",
    ]
)

print(f"dog and puppy:  {cosine(dog, puppy):.2f}")
print(f"dog and stocks: {cosine(dog, stocks):.2f}")
