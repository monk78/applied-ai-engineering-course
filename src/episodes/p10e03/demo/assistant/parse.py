import re
from dataclasses import dataclass
from typing import BinaryIO

from pypdf import PdfReader


@dataclass
class Section:
    title: str
    page: int
    text: str = ""


def parse(file: str | BinaryIO) -> list[Section]:
    sections: list[Section] = []
    for number, page in enumerate(PdfReader(file).pages, start=1):

        def visit(text, _cm, _tm, _font, size, number=number) -> None:
            if size > 13 and text.strip():
                sections.append(Section(text.strip(), number))
            elif size > 9.5 and sections and not text.strip().isdigit():
                sections[-1].text += text

        page.extract_text(visitor_text=visit)

    for section in sections:
        section.text = clean(section.text)
    return sections


def clean(text: str) -> str:
    text = re.sub(r"(\w)-\n(\w)", r"\1\2", text)  # appear-\nance
    return re.sub(r"\s+", " ", text).strip()
