from tokenizers import Tokenizer

tokenizer = Tokenizer.from_file("tokenizer.json").compile()

SENTENCES = {
    "English": "The library is open today.",
    "Spanish": "La biblioteca está abierta hoy.",
    "Hindi": "पुस्तकालय आज खुला है।",
}

for language, sentence in SENTENCES.items():
    tokens = len(tokenizer.encode(sentence).ids)
    print(f"{language:8} {len(sentence):3} characters {tokens:3} tokens")
