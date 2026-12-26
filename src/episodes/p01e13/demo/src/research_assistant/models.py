from dataclasses import dataclass, field


@dataclass
class Paper:
    title: str
    pages: int
    chunks: list[str] = field(default_factory=list)

    def split(self, text: str, size: int) -> None:
        """Cut a text into chunks of a few words."""
        words = text.split()
        for start in range(0, len(words) - size + 1, size):
            self.chunks.append(" ".join(words[start : start + size]))
