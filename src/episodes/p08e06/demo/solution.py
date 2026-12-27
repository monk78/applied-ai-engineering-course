import csv
from collections.abc import Iterable

from settings import settings


class IndexFile:
    """For customers whose files have names like 00417.pdf, and a list with the titles."""

    def names(self) -> Iterable[str]:
        with (settings.papers / "index.csv").open() as file:
            return [f"{row['title']} ({row['year']})" for row in csv.DictReader(file)]
