import hashlib

from assistant.answer import VERSION
from assistant.settings import settings


def cache_key(question: str, user: str) -> str:
    normal = " ".join(question.lower().strip(" ?").split())
    parts = [user, VERSION, settings.chat_model, str(settings.sources), normal]
    return hashlib.sha256("|".join(parts).encode()).hexdigest()
