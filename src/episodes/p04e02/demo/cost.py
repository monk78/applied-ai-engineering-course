INPUT_PRICE = 1.00  # dollars per million tokens, an example
OUTPUT_PRICE = 5.00


def cost(tokens_in: int, tokens_out: int) -> float:
    return (tokens_in * INPUT_PRICE + tokens_out * OUTPUT_PRICE) / 1_000_000


print(f"One abstract:    ${cost(200, 70):.5f}")
print(f"100,000 of them: ${cost(200, 70) * 100_000:.2f}")
