def logged(function):
    def wrapper(*args):
        print("calling", function.__name__)
        function(*args)

    return wrapper


@logged
def pages():
    return 15


print(pages())
