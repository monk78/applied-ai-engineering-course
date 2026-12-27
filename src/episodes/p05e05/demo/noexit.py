import sys

import rag

rag.RULES = """You answer questions about research papers with the sources below.
Answer in one or two sentences."""
print(rag.answer(sys.argv[1])[0])
