from collections.abc import Callable

Source = tuple[str, int]  # the paper and the page


def brackets(text: str, sources: list[Source]) -> str:
    return text + " " + ", ".join(f"[{paper}, page {page}]" for paper, page in sources)


def footnotes(text: str, sources: list[Source]) -> str:
    marks = "".join(f"[^{number}]" for number, _ in enumerate(sources, start=1))
    notes = [f"[^{number}]: {paper}, page {page}" for number, (paper, page) in enumerate(sources, start=1)]
    return "\n".join([text + marks, "", *notes])


def form(text: str, sources: list[Source]) -> str:
    return "\n".join([f"FINDING: {text}", *(f"SOURCE:  {paper}, p. {page}" for paper, page in sources)])


FORMATS: dict[str, Callable[[str, list[Source]], str]] = {
    "brackets": brackets,
    "footnotes": footnotes,
    "form": form,
}
