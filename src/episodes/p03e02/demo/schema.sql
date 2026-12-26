CREATE TABLE papers (
    id     integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title  text NOT NULL,
    year   integer NOT NULL,
    pages  integer,
    read   boolean NOT NULL DEFAULT false
);
