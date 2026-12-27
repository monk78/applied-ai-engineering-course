from pathlib import Path

from markdown_it import MarkdownIt

from assistant import PAPER, TRUSTING, ask

answer = ask(TRUSTING, PAPER, "What did the study find? One sentence.")
print(answer)
Path("answer.html").write_text(MarkdownIt().render(answer))
