import json
from pathlib import Path

library = Path("library.json")

anna = json.loads(library.read_text())
ben = json.loads(library.read_text())

anna.append("LoRA")
library.write_text(json.dumps(anna))

ben.append("RAG")
library.write_text(json.dumps(ben))

print(library.read_text())
