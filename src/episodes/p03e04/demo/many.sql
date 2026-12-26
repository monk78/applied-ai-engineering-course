CREATE TABLE papers (
    id     integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title  text NOT NULL,
    year   integer NOT NULL
);

INSERT INTO papers (title, year)
SELECT 'Paper ' || n, 1950 + n % 75
FROM generate_series(1, 1000000) AS n;

CREATE TABLE credits (
    name    text PRIMARY KEY,
    amount  integer NOT NULL CHECK (amount >= 0)
);

INSERT INTO credits VALUES ('Anna', 100), ('Ben', 100);

VACUUM ANALYZE;
