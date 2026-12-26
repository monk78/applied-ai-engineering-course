import sys

from model import next_tokens

text = sys.argv[1]

for _ in range(8):
    options = next_tokens(text)
    text += max(options, key=options.get)
    print(text)
