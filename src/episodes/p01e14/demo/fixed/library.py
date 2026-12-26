import logging
from pathlib import Path

logger = logging.getLogger(__name__)

FILE = Path.home() / "assistant" / "library.txt"


def add(title: str) -> None:
    logger.info("Writing to %s", FILE.absolute())
    with FILE.open("a", encoding="utf-8") as file:
        file.write(title + "\n")


def titles() -> list[str]:
    logger.info("Reading from %s", FILE.absolute())
    if not FILE.exists():
        logger.warning("No library yet, starting empty")
        return []
    return FILE.read_text(encoding="utf-8").splitlines()
