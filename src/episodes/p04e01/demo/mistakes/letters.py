from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("tokenizer.json").compile()

for word in ["library", "Library", " library", "LIBRARY"]:
    print(f"{word!r:12} {tokenizer.encode(word).ids}")
