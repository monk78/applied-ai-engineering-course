import sys

from formats import FORMATS

answer = "A nap of 20 minutes helped the memory."
print(FORMATS[sys.argv[1]](answer, [("nap-study", 4), ("naps-at-work", 11)]))
