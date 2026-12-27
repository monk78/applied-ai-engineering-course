"""who may see what"""

from alembic import op

revision = "0002"
down_revision = "0001"

RULES = """
ALTER TABLE papers ENABLE ROW LEVEL SECURITY;
CREATE POLICY my_teams ON papers USING (
    team = ANY (string_to_array(current_setting('app.teams', true), ','))
);

ALTER TABLE chunks ENABLE ROW LEVEL SECURITY;
CREATE POLICY my_papers ON chunks USING (paper_id IN (SELECT id FROM papers));

GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO assistant;
GRANT SELECT, INSERT, UPDATE, DELETE ON papers, chunks, jobs, research TO assistant;
GRANT INSERT ON audit TO assistant;
"""


def upgrade() -> None:
    op.execute(RULES)


def downgrade() -> None:
    op.execute("DROP POLICY my_papers ON chunks; DROP POLICY my_teams ON papers")
