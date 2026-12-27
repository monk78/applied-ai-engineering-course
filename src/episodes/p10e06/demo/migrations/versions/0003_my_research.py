"""everybody sees only their own research"""

from alembic import op

revision = "0003"
down_revision = "0002"


def upgrade() -> None:
    op.execute("ALTER TABLE research ENABLE ROW LEVEL SECURITY")
    op.execute("""
        CREATE POLICY only_mine ON research
        USING (person = current_setting('app.person', true))
    """)


def downgrade() -> None:
    op.execute("DROP POLICY only_mine ON research")
    op.execute("ALTER TABLE research DISABLE ROW LEVEL SECURITY")
