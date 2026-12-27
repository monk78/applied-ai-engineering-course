from hybrid import hybrid
from judge import is_faithful

sources = "\n\n".join(chunk.text for chunk in hybrid("How much does seaborn cost?", 4))
for answer in (
    "Seaborn is built on matplotlib.",
    "Seaborn is free and open-source software.",
):
    print(answer)
    print("  ", is_faithful(answer, sources)[1])
