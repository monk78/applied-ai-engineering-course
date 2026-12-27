CREATE INDEX ON many
USING hnsw (embedding vector_cosine_ops);
