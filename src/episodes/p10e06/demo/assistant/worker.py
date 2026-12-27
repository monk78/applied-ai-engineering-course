import sys
import time
from datetime import UTC, datetime, timedelta

from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from assistant.database import engine, session_for
from assistant.ingest import read, save
from assistant.models import Job
from assistant.security import Person

MAX_ATTEMPTS = 3
TIMEOUT = timedelta(seconds=60)


def claim(session: Session) -> Job | None:
    now = datetime.now(UTC)
    lost = (Job.status == "running") & (Job.started_at < now - TIMEOUT)
    job = session.scalar(
        select(Job)
        .where(or_(Job.status == "queued", lost))
        .order_by(Job.id)
        .limit(1)
        .with_for_update(skip_locked=True)
    )
    if job:
        job.status, job.started_at = "running", now
        job.attempts += 1
        session.commit()
    return job


def run_next() -> bool:
    with Session(engine) as session:
        job = claim(session)
        if job is None:
            return False
        try:
            chunks = read(job.paper, f"papers/{job.team}/{job.paper}.pdf")
            with session_for(Person("worker", [job.team])) as papers:
                save(papers, job.paper, job.team, chunks)
            job.status, job.error = "done", None
        except Exception as error:  # noqa: BLE001
            job.status = "failed" if job.attempts >= MAX_ATTEMPTS else "queued"
            job.error = str(error)
        print(f"{job.paper:9} {job.team:10} {job.status}", flush=True)
        session.commit()
        return True


def is_empty() -> bool:
    with Session(engine) as session:
        open_jobs = select(Job).where(Job.status.in_(["queued", "running"])).limit(1)
        return session.scalar(open_jobs) is None


if __name__ == "__main__":
    while not ("--stop-when-empty" in sys.argv and is_empty()):
        if not run_next():
            time.sleep(1)
