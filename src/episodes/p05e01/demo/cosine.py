from math import sqrt


def cosine(a: list[float], b: list[float]) -> float:
    product = sum(x * y for x, y in zip(a, b, strict=True))
    length_a = sqrt(sum(x * x for x in a))
    length_b = sqrt(sum(x * x for x in b))
    return product / (length_a * length_b)
