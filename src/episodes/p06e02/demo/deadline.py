import time

MAX_SECONDS = 60


def steps(count: int):
    deadline = time.monotonic() + MAX_SECONDS
    for step in range(count):
        if time.monotonic() > deadline:
            raise TimeoutError("I stopped: too much time.")
        yield step
