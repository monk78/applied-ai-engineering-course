import logging

from research_assistant.library import add

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s",
)
add("Adam")
