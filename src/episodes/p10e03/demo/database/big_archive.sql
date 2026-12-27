-- For practice: 200 invented papers of another team, with vectors close to ours.
DO $$ BEGIN PERFORM setseed(0.5); END $$;

INSERT INTO papers (name, team)
SELECT 'old-' || n, 'archive' FROM generate_series(1, 200) AS n;

INSERT INTO chunks (paper_id, section, page, text, embedding)
SELECT papers.id, 'Old', 1, 'An old text', (
    SELECT array_agg(number + (random() - 0.5) * 0.1) FROM unnest(ours.numbers) AS number
)::vector
FROM papers, generate_series(1, 10) AS n, LATERAL (
    SELECT embedding::real[] AS numbers
    FROM chunks JOIN papers AS nap ON nap.id = chunks.paper_id
    WHERE nap.team = 'sleep-lab' ORDER BY md5(n || '-' || papers.id) LIMIT 1
) AS ours
WHERE papers.team = 'archive';
