import os
import sys
import tomllib
from datetime import date
from pathlib import Path

MODEL = os.environ.get("MODEL", "qwen3:4b-instruct")


def check(name: str) -> str:
    models = tomllib.loads(Path("models.toml").read_text())["model"]
    entry = next((model for model in models if model["name"] == name), None)
    if entry is None:
        sys.exit(f"STOP: nobody has approved {name}")
    if entry["review"] < date.today():
        sys.exit(f"STOP: {name} had to be reviewed by {entry['review']}, ask {entry['owner']}")
    return f"{name}: {entry['used_for']}, approved by {entry['approved_by']}"


if __name__ == "__main__":
    print(check(MODEL))
    print("The assistant is starting ...")
