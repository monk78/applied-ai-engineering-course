from secrets import token_urlsafe

from sqlalchemy import text

from assistant.models import engine
from assistant.secret_store import read_secret, write_secret

new = token_urlsafe(32)
with engine.begin() as connection:
    connection.execute(text(f"ALTER ROLE assistant PASSWORD '{new}'"))
    connection.execute(
        text("""SELECT pg_terminate_backend(pid) FROM pg_stat_activity
                WHERE usename = 'assistant' AND pid <> pg_backend_pid()""")
    )
write_secret("assistant", {**read_secret("assistant"), "db_password": new})
print("New password is active")
