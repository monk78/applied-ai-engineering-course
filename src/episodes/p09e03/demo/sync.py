import sqlite3

import httpx

db = sqlite3.connect("ours.db", check_same_thread=False)
db.executescript("""
    CREATE TABLE IF NOT EXISTS papers (id TEXT PRIMARY KEY, text TEXT, teams TEXT);
    CREATE TABLE IF NOT EXISTS state (cursor INTEGER);
    INSERT INTO state SELECT 0 WHERE NOT EXISTS (SELECT 1 FROM state);
""")


def apply(change: dict) -> None:
    if change["deleted"]:
        db.execute("DELETE FROM papers WHERE id = ?", [change["id"]])
        return
    db.execute(
        "INSERT INTO papers VALUES (:id, :text, :teams) "
        "ON CONFLICT (id) DO UPDATE SET text = excluded.text, teams = excluded.teams",
        {"id": change["id"], "text": change["text"], "teams": ",".join(change["teams"])},
    )


def sync() -> int:
    total = 0
    (cursor,) = db.execute("SELECT cursor FROM state").fetchone()
    while True:
        reply = httpx.get("http://localhost:9000/changes", params={"after": cursor})
        page = reply.raise_for_status().json()
        if not page["changes"]:
            return total
        with db:
            for change in page["changes"]:
                print(f"  {'delete' if change['deleted'] else 'save'} {change['id']}", flush=True)
                apply(change)
            cursor = page["cursor"]
            db.execute("UPDATE state SET cursor = ?", [cursor])
        total += len(page["changes"])


if __name__ == "__main__":
    print(f"{sync()} changes")
    print("we have:", ", ".join(id for (id,) in db.execute("SELECT id FROM papers ORDER BY id")))
