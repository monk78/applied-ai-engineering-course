from rich.console import Console
from rich.table import Table

from research_assistant.library import papers


def main():
    table = Table("Paper", "Pages")
    for paper in papers:
        table.add_row(paper["title"], str(paper["pages"]))
    Console().print(table)
