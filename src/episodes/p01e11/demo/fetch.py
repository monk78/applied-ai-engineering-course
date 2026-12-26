from time import sleep

from research_assistant.timing import timed


@timed
def fetch(title, delay=0.2):
    """Pretend to download a paper."""
    sleep(delay)
    return f"{title}: done"


print(fetch("Adam"))
print(fetch("BERT", delay=0.6))
