from paper import load

chunks = load("seaborn.pdf")
for chunk in chunks[1:9]:
    print(f"{chunk.section:18} {len(chunk.text.split()):4} words")
print(len(chunks), "chunks")
