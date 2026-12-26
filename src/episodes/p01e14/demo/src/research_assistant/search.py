def count_word(text: str, word: str) -> int:
    """Count how often a word appears in a text."""
    words = text.lower().split()
    return words.count(word.lower())
