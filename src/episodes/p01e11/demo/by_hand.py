from time import perf_counter, sleep


def timed(function):
    def wrapper():
        start = perf_counter()
        result = function()
        print(f"{function.__name__} took {perf_counter() - start:.2f} s")
        return result

    return wrapper


def download():
    sleep(0.5)
    return "15 pages"


download = timed(download)
print(download())
