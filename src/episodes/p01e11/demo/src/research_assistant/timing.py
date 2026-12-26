from functools import wraps
from time import perf_counter


def timed(function):
    """Print how long each call of a function takes."""

    @wraps(function)
    def wrapper(*args, **kwargs):
        start = perf_counter()
        result = function(*args, **kwargs)
        seconds = perf_counter() - start
        print(f"{function.__name__} took {seconds:.2f} s")
        return result

    return wrapper
