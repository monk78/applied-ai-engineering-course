from pathlib import Path

path = Path("src/research_assistant/models.py")
path.write_text(path.read_text().replace("len(words) - size + 1", "len(words)"))
