import json
from pathlib import Path


def save(papers, path):
    """Write the papers to a JSON file."""
    text = json.dumps(papers, indent=2)
    Path(path).write_text(text, encoding="utf-8")


def load(path):
    """Read the papers, or start with an empty library."""
    try:
        text = Path(path).read_text(encoding="utf-8")
    except FileNotFoundError:
        return []
    return json.loads(text)
