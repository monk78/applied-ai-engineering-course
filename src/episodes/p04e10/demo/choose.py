from hosted import HostedLLM
from llm import LLM
from local import OllamaLLM
from settings import Settings


def get_llm() -> LLM:
    s = Settings()
    if s.llm_provider == "ollama":
        return OllamaLLM(s.ollama_model)
    return HostedLLM(s.hosted_url, s.hosted_key.get_secret_value(), s.hosted_model)
