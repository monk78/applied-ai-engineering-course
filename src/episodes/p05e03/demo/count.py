import sys

from pypdf import PdfReader

pages = PdfReader(sys.argv[1]).pages
text = "".join(page.extract_text() for page in pages)
print(f"{len(pages)} pages, {len(text)} characters")
