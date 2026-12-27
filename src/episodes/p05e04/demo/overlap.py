from paper import load

chunks = load("seaborn.pdf")
print("One chunk ends with:")
print("  ", chunks[17].text.split(". ")[-1])
print("The next one starts with:")
print("  ", chunks[18].text.split(". ")[0] + ".")
