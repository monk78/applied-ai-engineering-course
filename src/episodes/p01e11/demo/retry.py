from functools import wraps


def retry(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        for attempt in range(1, 4):
            try:
                return function(*args, **kwargs)
            except ConnectionError:
                print("Attempt", attempt, "failed")
        raise ConnectionError("Gave up after 3 attempts")

    return wrapper


answers = iter([ConnectionError(), ConnectionError(), "15 pages"])


@retry
def fetch():
    answer = next(answers)
    if isinstance(answer, Exception):
        raise answer
    return answer


print(fetch())
