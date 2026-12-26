INSERT INTO papers (title, year) VALUES
    ('Adam', 2014), ('Attention Is All You Need', 2017), ('T5', 2019), ('RAG', 2020);
INSERT INTO authors (name) VALUES
    ('Diederik Kingma'), ('Jimmy Ba'), ('Noam Shazeer'), ('Colin Raffel'), ('Patrick Lewis');
INSERT INTO paper_authors VALUES (1, 1), (1, 2), (2, 3), (3, 3), (3, 4);
INSERT INTO chunks (paper_id, text) VALUES
    (1, 'Adam adapts the step size.'), (1, 'It needs little memory.'), (1, 'It works well in practice.'),
    (2, 'The Transformer uses only attention.'), (3, 'Every task becomes text to text.');
