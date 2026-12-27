from parse import parse

SKIP = {"References", "Acknowledgements"}

sections = [s for s in parse("seaborn.pdf") if s.title not in SKIP]
for section in sections:
    print(f"{len(section.text.split()):4} words  {section.title}")
