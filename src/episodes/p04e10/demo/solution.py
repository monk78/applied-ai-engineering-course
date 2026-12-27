from fallback import FallbackLLM
from hosted import HostedLLM
from local import OllamaLLM

llm = FallbackLLM(
    HostedLLM("http://localhost:1/v1", "wrong-address", "practice-1"),
    OllamaLLM("qwen3:4b-instruct"),
)
print(llm.answer("Answer in one short sentence.", "What is a library?"))
