from functools import wraps
from time import perf_counter, sleep


def slower_than(limit):
    def decorator(function):
        @wraps(function)
        def wrapper(*args, **kwargs):
            start = perf_counter()
            result = function(*args, **kwargs)
            seconds = perf_counter() - start
            if seconds > limit:
                print(f"SLOW: {function.__name__}, {seconds:.2f} s")
            return result

        return wrapper

    return decorator


@slower_than(0.5)
def fetch(delay):
    sleep(delay)


fetch(0.1)
fetch(0.8)
