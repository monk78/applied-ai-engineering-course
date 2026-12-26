from pathlib import Path
from string import Template

FOLDER = Path("prompts")


def render(name: str, **values: str) -> str:
    template = Template((FOLDER / f"{name}.txt").read_text())
    return template.substitute(values)
