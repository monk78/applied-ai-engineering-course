from llm import LLM, Answer, LLMError


class FallbackLLM:
    def __init__(self, first: LLM, second: LLM) -> None:
        self.first = first
        self.second = second

    def answer(self, rules: str, question: str) -> Answer:
        try:
            return self.first.answer(rules, question)
        except LLMError as error:
            print(f"First model failed: {error}")
            return self.second.answer(rules, question)
