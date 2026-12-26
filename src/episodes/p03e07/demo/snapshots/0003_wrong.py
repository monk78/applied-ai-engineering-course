"""rename pages

Revision ID: 0003
Revises: 0002
Create Date: 2026-12-26 16:23:14.132981

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '0003'
down_revision: Union[str, Sequence[str], None] = '0002'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.add_column('papers', sa.Column('page_count', sa.Integer(), nullable=True))
    op.drop_column('papers', 'pages')


def downgrade() -> None:
    """Downgrade schema."""
    op.add_column('papers', sa.Column('pages', sa.INTEGER(), autoincrement=False, nullable=True))
    op.drop_column('papers', 'page_count')
