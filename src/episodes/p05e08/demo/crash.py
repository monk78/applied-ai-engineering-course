import os

from sqlalchemy.orm import Session

from models import engine
from worker import claim, run_next

run_next()
with Session(engine) as session:
    job = claim(session)
    print(f"{job.paper:9} attempt {job.attempts}  power cut!", flush=True)
    os._exit(1)
