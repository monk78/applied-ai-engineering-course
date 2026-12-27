FROM python:3.14-slim
RUN pip install uv
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev
COPY . .
USER 1000
CMD [".venv/bin/python", "main.py"]
