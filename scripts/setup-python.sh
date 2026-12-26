#!/usr/bin/env bash
# Creates the Python environment in which the course's code is run and recorded.
set -euo pipefail
cd "$(dirname "$0")/.."
command -v uv >/dev/null || { echo "Install uv first: https://docs.astral.sh/uv/getting-started/installation/"; exit 1; }
uv venv --python 3.14 .venv-course
uv pip install --python .venv-course -r tts/course-requirements.txt
.venv-course/bin/python --version
