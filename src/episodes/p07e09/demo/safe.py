import re

IMAGE_OR_LINK = re.compile(r"!?\[([^\]]*)\]\([^)]*\)")
ADDRESS = re.compile(r"(https?://|www\.)\S+")


def plain(answer: str) -> str:
    answer = IMAGE_OR_LINK.sub(r"\1", answer)
    return ADDRESS.sub("(link removed)", answer)
