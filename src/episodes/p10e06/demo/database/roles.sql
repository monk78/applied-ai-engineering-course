CREATE ROLE assistant LOGIN PASSWORD 'only-for-development';
CREATE SCHEMA agent AUTHORIZATION assistant;
