INSERT INTO people (name, email) VALUES
    ('Maria', 'maria@halden.example'), ('Jonas', 'jonas@halden.example'), ('Tom', 'tom@halden.example');
INSERT INTO questions (at, person, question, answer) VALUES
    (now() - interval '47 days', 2, 'How much coffee is too much?', '...'),
    (now() - interval '41 days', 3, 'Does a nap help the memory?', '...'),
    (now() - interval '12 days', 3, 'I sleep badly. Is it the coffee?', '...'),
    (now() - interval '3 days', 3, 'Can a boss refuse a raise?', '...');
INSERT INTO audit (at, person, action, paper, model) VALUES
    (now() - interval '47 days', 2, 'read', 'coffee', 'qwen3:4b-instruct'),
    (now() - interval '41 days', 3, 'read', 'nap', 'qwen3:4b-instruct'),
    (now() - interval '12 days', 3, 'read', 'coffee', 'qwen3:4b-instruct'),
    (now() - interval '3 days', 3, 'read', 'handbook', 'qwen3:4b-instruct'),
    (now() - interval '2 days', 1, 'read', 'raises-2027', 'qwen3:4b-instruct');
