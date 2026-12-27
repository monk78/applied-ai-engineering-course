from pathlib import Path


def section(text: str, title: str) -> str:
    return text.split(f"## {title}\n")[1].split("\n\n")[0].replace("\n", " ")


for file in sorted(Path("docs/decisions").glob("*.md")):
    text = file.read_text()
    print(text.splitlines()[0].removeprefix("# "))
    print("   price:     ", section(text, "The price"))
    print("   look again:", section(text, "Look again when"))
