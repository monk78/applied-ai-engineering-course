from pypdf import PdfReader

reader = PdfReader("seaborn.pdf")
print(len(reader.pages), "pages:", reader.metadata.title)
print(reader.pages[0].extract_text())
