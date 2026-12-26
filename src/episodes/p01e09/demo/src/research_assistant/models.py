from dataclasses import dataclass, field


@dataclass
class Chunk:
    text: str
    position: int


@dataclass
class Paper:
    title: str
    pages: int
    chunks: list[Chunk] = field(default_factory=list)

    def reading_time(self):
        """Return a rough reading time in minutes."""
        return self.pages * 2

    def split(self, text, size):
        """Cut a text into chunks of a few words."""
        words = text.split()
        for start in range(0, len(words), size):
            piece = " ".join(words[start:start + size])
            self.chunks.append(Chunk(piece, len(self.chunks)))
