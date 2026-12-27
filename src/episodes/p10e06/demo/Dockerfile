FROM python:3.14-slim AS build
WORKDIR /app
RUN pip install uv
ENV UV_COMPILE_BYTECODE=1
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev

FROM python:3.14-slim
WORKDIR /app
RUN useradd assistant && mkdir papers && chown assistant papers
COPY --from=build /app/.venv .venv
COPY alembic.ini .
COPY migrations migrations
COPY assistant assistant
ENV PATH="/app/.venv/bin:$PATH"
USER assistant
CMD ["uvicorn", "assistant.main:app", "--host", "0.0.0.0", "--port", "8000", "--forwarded-allow-ips", "*"]
