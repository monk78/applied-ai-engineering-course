from parse import parse

SIZE = 700

text = parse("seaborn.pdf")[4].text
pieces = [text[i : i + SIZE] for i in range(0, len(text), SIZE)]
for piece in pieces[3:6]:
    print(f"{piece[:42]} ... {piece[-28:]}")
