from pypdf import PdfReader


def show(text, _cm, _tm, _font, size) -> None:
    if text.strip():
        print(f"{size:4.1f}  {text.strip()[:60]}")


PdfReader("seaborn.pdf").pages[0].extract_text(visitor_text=show)
