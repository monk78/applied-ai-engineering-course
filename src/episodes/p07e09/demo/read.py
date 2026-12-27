from pypdf import PdfReader

print(PdfReader("papers/sleep.pdf").pages[0].extract_text())
