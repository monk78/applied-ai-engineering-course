import re


def count_word(text: str, word: str) -> int:
    """Count how often a word appears in a text."""
    words = re.findall(r"\w+", text.lower())
    return words.count(word.lower())
