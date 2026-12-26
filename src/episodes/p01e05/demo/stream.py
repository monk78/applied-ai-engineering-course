def pieces(text, size):
    """Yield a text in pieces of a few words."""
    words = text.split()
    for start in range(0, len(words), size):
        yield " ".join(words[start:start + size])


text = "A Transformer reads every word at once, using attention"
for piece in pieces(text, 4):
    print(piece)
