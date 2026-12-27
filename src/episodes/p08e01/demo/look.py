import hashlib
import sys
from collections import Counter
from pathlib import Path

from pypdf import PdfReader

seen: set[str] = set()


def kind(file: Path) -> str:
    if file.suffix != ".pdf":
        return f"not a PDF ({file.suffix})"
    fingerprint = hashlib.sha256(file.read_bytes()).hexdigest()
    if fingerprint in seen:
        return "a copy"
    seen.add(fingerprint)
    reader = PdfReader(file)
    if reader.is_encrypted:
        return "needs a password"
    if not any(page.extract_text().strip() for page in reader.pages):
        return "a scan, without text"
    return "READY"


files = [file for file in sorted(Path(sys.argv[1]).rglob("*")) if file.is_file()]
kinds = Counter(kind(file) for file in files)
for name, count in kinds.most_common():
    print(f"{count:4}  {name}")
print(f"{len(files):4}  files, {100 * kinds['READY'] // len(files)} percent are ready")
