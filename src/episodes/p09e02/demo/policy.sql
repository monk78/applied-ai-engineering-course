ALTER TABLE chunks ENABLE ROW LEVEL SECURITY;

CREATE POLICY only_my_teams ON chunks FOR SELECT USING (
    paper IN (
        SELECT paper FROM access
        WHERE team = ANY (string_to_array(current_setting('app.teams', true), ','))
    )
);
