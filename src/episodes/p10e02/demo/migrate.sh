#!/bin/bash
# The migrations run as the owner of the tables, and never as our program.
export DATABASE_URL=postgresql+psycopg://postgres:only-for-development@localhost:5432/postgres
uv run alembic upgrade head
