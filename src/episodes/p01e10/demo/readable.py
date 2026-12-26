from dataclasses import dataclass
from typing import Protocol

from research_assistant.models import Paper


class Readable(Protocol):
    def reading_time(self) -> int: ...


@dataclass
class BlogPost:
    words: int

    def reading_time(self) -> int:
        return self.words // 200


def total(items: list[Readable]) -> int:
    return sum(item.reading_time() for item in items)


print(total([Paper("Adam", 15), BlogPost(1000)]))
