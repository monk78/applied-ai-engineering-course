CREATE EXTENSION vector;
CREATE TABLE chunks (id serial PRIMARY KEY, paper text, text text, embedding vector(768));
CREATE TABLE access (paper text, team text);

CREATE ROLE assistant LOGIN PASSWORD 'only-for-development';
GRANT SELECT ON chunks, access TO assistant;
