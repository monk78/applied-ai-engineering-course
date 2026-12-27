"""Not the real assistant. Three prepared answers, to find out what Jonas needs."""

import sys

PREPARED = {
    "nap": "A nap of 20 minutes helped the memory. [nap-study.pdf, page 4]",
    "coffee": "Coffee after 4 pm made the sleep 40 minutes shorter. [coffee.pdf, page 7]",
    "light": "Bright light in the evening delayed the sleep. [light.pdf, page 2]",
}


def answer(question: str) -> str:
    for word, text in PREPARED.items():
        if word in question.lower():
            return text
    return "Sleep is important for the memory."


if __name__ == "__main__":
    print(answer(sys.argv[1]))
