import sys

from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("tokenizer.json").compile()

ids = tokenizer.encode(sys.argv[1]).ids
pieces = [tokenizer.decode([number]) for number in ids]

print(len(ids), "tokens")
print(pieces)
print(ids)
