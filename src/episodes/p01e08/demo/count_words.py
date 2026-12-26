def count_words(path):
    total = 0
    try:
        with open(path, encoding="utf-8") as file:
            for line in file:
                total = total + len(line.split())
    except FileNotFoundError:
        print("There is no file called", path)
    return total


print(count_words("abstract.txt"))
print(count_words("missing.txt"))
