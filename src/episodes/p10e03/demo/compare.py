from people import PEOPLE

from assistant.database import session_for
from assistant.llm import embed
from assistant.search import by_meaning

vector = embed(["How long is the best nap?"], kind="query")[0]
for scan in ["off", "strict_order"]:
    with session_for(PEOPLE["Jonas"]) as session:
        found = by_meaning(session, vector, limit=5, scan=scan)
        print(f"{scan:12} {len(found)} of 5: {', '.join(chunk.paper.name for chunk in found)}")
