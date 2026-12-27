FROM python:3.14
WORKDIR /app
COPY . .
RUN pip install uv
RUN uv sync --locked
CMD ["uv", "run", "uvicorn", "assistant.main:app", "--host", "0.0.0.0", "--port", "8000"]
