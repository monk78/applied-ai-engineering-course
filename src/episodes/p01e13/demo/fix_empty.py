from pathlib import Path

path = Path("src/research_assistant/importing.py")
path.write_text(path.read_text().replace("if not text:", "if not text.strip():"))
