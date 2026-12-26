from pathlib import Path

from tokenizers import Tokenizer

CONTEXT_WINDOW = 262_144

tokenizer = Tokenizer.from_file("tokenizer.json").compile()
text = Path("paper.txt").read_text()
tokens = len(tokenizer.encode(text).ids)

print(f"Characters: {len(text):,}")
print(f"Words:      {len(text.split()):,}")
print(f"Tokens:     {tokens:,}")
print(f"Papers like this in one context: {CONTEXT_WINDOW // tokens}")
