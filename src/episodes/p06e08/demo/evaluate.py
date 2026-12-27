from agent import ask

CASES = [
    ("What does the section Summary of the umap paper say?", ["read_section"]),
    ("Which error bars does seaborn show by default?", ["search_papers"]),
    ("Which file formats does ArviZ use?", ["search_papers"]),
    ("Can Pingouin compute effect sizes?", ["search_papers"]),
    ("Say hello in French.", []),
]

good = 0
for question, expected in CASES:
    path = ask(question).path
    good += path == expected
    print("ok " if path == expected else "BAD", question, "->", " ".join(path) or "no tool")
print(f"{good} of {len(CASES)} paths are right")
