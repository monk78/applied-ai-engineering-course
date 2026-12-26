import sys

from model import next_tokens

for token, probability in next_tokens(sys.argv[1]).items():
    print(f"{probability:6.1%}  {token!r}")
