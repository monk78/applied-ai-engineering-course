from pathlib import Path

import psycopg
from data import PAPERS
from main import ADMIN, embed

with psycopg.connect(ADMIN) as db:
    db.execute(Path("setup.sql").read_text())
    for paper, team, text in PAPERS:
        vector = embed(f"search_document: {text}")
        db.execute("INSERT INTO chunks (paper, text, embedding) VALUES (%s, %s, %s)", [paper, text, vector])
        db.execute("INSERT INTO access VALUES (%s, %s)", [paper, team])
