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
    op.alter_column('papers', 'pages', new_column_name='page_count')


def downgrade() -> None:
    """Downgrade schema."""
    op.alter_column('papers', 'page_count', new_column_name='pages')
