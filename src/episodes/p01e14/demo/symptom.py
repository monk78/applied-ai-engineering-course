abstract = "Adam adapts the step size of every weight. A weight, once learned, stays."


def count_word(text, word):
    words = text.lower().replace(".", "").split()
    return words.count(word)


print(count_word(abstract, "weight"))
