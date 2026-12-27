CREATE TABLE people (
    id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name text, email text
);
CREATE TABLE questions (
    at timestamptz DEFAULT now(), question text, answer text,
    person int REFERENCES people ON DELETE CASCADE
);
CREATE TABLE audit (
    at timestamptz DEFAULT now(), person int, action text, paper text, model text
);

CREATE ROLE assistant LOGIN PASSWORD 'only-for-development';
GRANT SELECT, INSERT, DELETE ON people, questions TO assistant;
GRANT INSERT ON audit TO assistant;

CREATE ROLE auditor LOGIN PASSWORD 'only-for-development';
GRANT SELECT ON audit, people TO auditor;
