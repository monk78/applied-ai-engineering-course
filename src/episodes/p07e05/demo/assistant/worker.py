import sys
import time
from datetime import UTC, datetime, timedelta

from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from assistant.ingest import ingest
from assistant.models import Job, engine

MAX_ATTEMPTS = 3
TIMEOUT = timedelta(seconds=30)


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
            ingest(session, job.paper)
            job.status = "done"
        except Exception as error:  # noqa: BLE001
            session.rollback()
            job.status = "failed" if job.attempts >= MAX_ATTEMPTS else "queued"
            job.error = str(error)
        job.finished_at = datetime.now(UTC)
        session.commit()
        print(f"{job.paper:9} attempt {job.attempts}  {job.status}", flush=True)
        return True


def is_empty() -> bool:
    with Session(engine) as session:
        return (
            session.scalar(select(Job).where(Job.status.in_(["queued", "running"])))
            is None
        )


if __name__ == "__main__":
    while not ("--stop-when-empty" in sys.argv and is_empty()):
        if not run_next():
            time.sleep(1)
