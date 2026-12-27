"""Builds the invented customer's shared folder from our six open papers."""

from pathlib import Path
from shutil import copy, rmtree

from pypdf import PdfReader, PdfWriter

folder = Path("shared-folder")
rmtree(folder, ignore_errors=True)
for name in ("Papers", "Papers/old", "Team Jonas", "Scans 2009"):
    (folder / name).mkdir(parents=True)

papers = sorted(Path("papers").glob("*.pdf"))
for paper in papers:
    copy(paper, folder / "Papers" / paper.name)
for paper in papers[:4]:
    copy(paper, folder / "Papers/old" / f"{paper.stem} (final) (2).pdf")
copy(papers[4], folder / "Team Jonas/READ THIS FIRST.pdf")

for number in range(1, 8):  # a scan is only a picture: it has pages, but no text
    scan = PdfWriter()
    scan.add_blank_page(595 + number, 842)
    scan.write(folder / f"Scans 2009/scan{number:03}.pdf")

for name in ("contract", "patent draft"):
    locked = PdfWriter(clone_from=PdfReader(papers[0]))
    locked.encrypt("secret", algorithm="RC4-128")
    locked.write(folder / f"Team Jonas/{name}.pdf")

for name in ("notes monday.docx", "results.xlsx", "results_new.xlsx"):
    (folder / "Team Jonas" / name).write_bytes(b"")
