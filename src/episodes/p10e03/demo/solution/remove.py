import sys

from people import PEOPLE
from sqlalchemy import delete

from assistant.database import session_for
from assistant.models import Paper

name, paper = sys.argv[1:]
with session_for(PEOPLE[name]) as session:
    removed = session.execute(delete(Paper).where(Paper.name == paper)).rowcount
    print(f"{paper}: removed" if removed else f"{paper}: there is no such paper")
