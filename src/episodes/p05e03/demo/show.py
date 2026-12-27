import sys

from parse import parse

for section in parse(sys.argv[1]):
    print(f"page {section.page}  {section.title}")
    print(f"        {section.text[:70]}")
