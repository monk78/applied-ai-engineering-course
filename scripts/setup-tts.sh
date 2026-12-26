#!/usr/bin/env bash
# Installs the local narration voice (Kokoro, Apache-2.0). Downloads about 350 MB once.
set -euo pipefail
cd "$(dirname "$0")/.."
command -v uv >/dev/null || { echo "Install uv first: https://docs.astral.sh/uv/getting-started/installation/"; exit 1; }
uv venv --python 3.13 .venv-tts
uv pip install --python .venv-tts -r tts/requirements.txt
mkdir -p tts/models
base=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -f "tts/models/$f" ] || { curl -fL --progress-bar -o "tts/models/$f.part" "$base/$f" && mv "tts/models/$f.part" "tts/models/$f"; }
done
(cd tts/models && shasum -a 256 -c ../models.sha256)
.venv-tts/bin/python tts/add_timing_output.py
