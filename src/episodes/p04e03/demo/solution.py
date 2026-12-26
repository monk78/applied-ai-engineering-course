from pathlib import Path

from summarize import summarize

for name in ["tidytext", "tokenizers", "UMAP"]:
    text = Path(f"papers/{name.lower()}.txt").read_text()
    summary = summarize(text, "v3")
    starts_right = summary.lower().removeprefix("the ").startswith(name.lower())
    print(summary)
    print(f"  name first: {starts_right}, words: {len(summary.split())}\n")
