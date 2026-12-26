SELECT title, pages
FROM papers
WHERE NOT read AND year >= 2018
ORDER BY pages DESC NULLS LAST
LIMIT 3;

UPDATE papers
SET pages = 19
WHERE title = 'RAG' AND pages IS NULL
RETURNING *;
