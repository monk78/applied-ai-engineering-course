-- 15,000 invented vectors, only to measure the speed
CREATE TABLE many (id serial PRIMARY KEY, embedding vector(768));
SELECT setseed(0.5);
INSERT INTO many (embedding)
SELECT (SELECT array_agg(random() - 0.5) FROM generate_series(1, 768) WHERE n > 0)::vector
FROM generate_series(1, 15000) AS n;
