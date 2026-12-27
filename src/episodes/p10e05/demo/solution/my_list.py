from sqlalchemy import select

from assistant.database import session_for
from assistant.main import Me, app
from assistant.models import Research


@app.get("/research")
def my_list(me: Me) -> list[dict[str, str | bool]]:
    with session_for(me) as session:
        return [
            {"id": research.id, "question": research.question, "done": bool(research.report)}
            for research in session.scalars(select(Research))
        ]
