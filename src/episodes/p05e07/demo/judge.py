from rag import ask_model

RULES = """You check answers. You get sources and an answer.
Is every claim in the answer supported by the sources? Your own knowledge does not count.
Reply with one short sentence as the reason, and then with the last word YES or NO."""


def is_faithful(answer: str, sources: str) -> tuple[bool, str]:
    reply = ask_model(RULES, f"Sources:\n{sources}\n\nAnswer: {answer}").strip()
    return reply.rstrip(".").endswith("YES"), reply
