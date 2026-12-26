CREATE TABLE papers (
    id     integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title  text NOT NULL UNIQUE,
    year   integer NOT NULL CHECK (year > 1900)
);

CREATE TABLE chunks (
    id        integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    paper_id  integer NOT NULL REFERENCES papers ON DELETE CASCADE,
    text      text NOT NULL
);

CREATE TABLE authors (
    id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name  text NOT NULL UNIQUE
);

CREATE TABLE paper_authors (
    paper_id   integer NOT NULL REFERENCES papers ON DELETE CASCADE,
    author_id  integer NOT NULL REFERENCES authors,
    PRIMARY KEY (paper_id, author_id)
);
