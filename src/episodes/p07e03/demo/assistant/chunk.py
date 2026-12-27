import re


def split(text: str, max_words: int = 120) -> list[str]:
    chunks: list[str] = []
    current: list[str] = []
    for sentence in re.split(r"(?<=[.!?]) ", text):
        if current and count([*current, sentence]) > max_words:
            chunks.append(" ".join(current))
            current = current[-1:]  # overlap: keep the last sentence
        current.append(sentence)
    return [*chunks, " ".join(current)]


def count(sentences: list[str]) -> int:
    return sum(len(sentence.split()) for sentence in sentences)
