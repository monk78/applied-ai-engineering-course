import logging

from research_assistant.library import titles

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s",
)
print("Papers:", len(titles()))
