from fastapi import FastAPI, HTTPException, UploadFile
from pypdf.errors import PdfReadError

from parse import Section, parse

app = FastAPI()
MAX_BYTES = 10_000_000


@app.post("/papers")
def upload(file: UploadFile) -> list[Section]:
    if file.size is None or file.size > MAX_BYTES:
        raise HTTPException(413, "The file is larger than 10 MB")
    try:
        sections = parse(file.file)
    except PdfReadError:
        raise HTTPException(422, "This is not a PDF that we can read")
    if not any(section.text for section in sections):
        raise HTTPException(422, "There is no text in this PDF. Is it a scan?")
    return sections
