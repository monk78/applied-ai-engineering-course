from embed import embed

vector = embed(["The dog sleeps on the sofa."])[0]

print(len(vector), "numbers")
print(vector[:4])
