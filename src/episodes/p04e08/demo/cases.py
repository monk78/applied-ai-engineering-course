import json
from collections.abc import Callable


def contains(word: str) -> Callable[[str], bool]:
    return lambda answer: word.lower() in answer.lower()


def short(answer: str) -> bool:
    return 5 <= len(answer.split()) <= 20


def json_list(answer: str) -> bool:
    try:
        return set(json.loads(answer)) == {"tidytext", "text2vec", "textreuse"}
    except ValueError:
        return False


CASES = [
    ("Who is the first author?", contains("Mullen")),
    ("Which package implements Unicode support?", contains("stringi")),
    ("In which year was the text-interchange format defined?", contains("2017")),
    ("How many stars does the package have on GitHub?", contains("I don't know")),
    ("When was the first version released?", contains("I don't know")),
    ("What is the paper about? Use at most 20 words.", short),
    ("Which packages depend on it? Reply with a JSON list of names only.", json_list),
]
