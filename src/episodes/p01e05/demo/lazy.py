def numbers():
    print("start")
    yield 1
    print("resume")
    yield 2


stream = numbers()
print("Nothing has run yet")
for number in stream:
    print(number)
