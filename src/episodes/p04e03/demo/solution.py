import sys
from pathlib import Path

from summarize import summarize

for name in ["tidytext", "tokenizers", "umap"]:
    text = Path(f"papers/{name}.txt").read_text()
    if "names" in sys.argv:
        text = f"Name of the software: {name}\n\n{text}"
    summary = summarize(text, "v3")
    ok = summary.lower().startswith(name) and len(summary.split()) <= 20
    print("ok  " if ok else "FAIL", summary)
