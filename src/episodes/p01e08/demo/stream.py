with open("abstract.txt", encoding="utf-8") as file:
    for line in file:
        print(len(line.split()), "words")
print("Closed:", file.closed)
