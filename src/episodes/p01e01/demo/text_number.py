title = "Attention Is All You Need"
word_count = 6000
words_per_minute = "200"

minutes = word_count / words_per_minute

print(title)
print("Reading time:", minutes, "minutes")

if minutes > 20:
    print("Long read. Start with the abstract.")
