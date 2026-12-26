def logged(function):
    def wrapper(*args):
        return function(*args)

    return wrapper


@logged
def pages():
    """Return the number of pages."""
    return 15


print(pages.__name__, pages.__doc__)
