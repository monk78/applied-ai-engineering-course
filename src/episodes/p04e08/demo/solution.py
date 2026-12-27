import sys

from cases import contains
from compare import test

MINE = [
    ("How much does the package cost?", contains("I don't know")),
    ("Is the package written for R? Answer only yes or no.", lambda a: a.lower().strip(".") == "yes"),
]

for model in sys.argv[1:]:
    test(model, MINE)
