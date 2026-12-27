import sys

from assistant.database import session_for
from assistant.search import hybrid
from people import PEOPLE

name, question = sys.argv[1:]
with session_for(PEOPLE[name]) as session:
    for chunk in hybrid(session, question):
        print(f"{chunk.paper.name:9} {chunk.section[:12]:12} {chunk.text[:58]}...")
