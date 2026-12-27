import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Recap,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 10, episode 2" title="Foundation and data model" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "foundation:"),
              left: "An empty folder",
              right: "Project, database, and a lock",
              tone: "blue",
            },
            {
              at: at("i-late", "later."),
              left: "A lock added later",
              right: "One query always forgets it",
              tone: "red",
            },
            {
              at: at("i-today", "test"),
              left: "At the end",
              right: "A test that tries to break in",
              tone: "green",
            },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Idea = () => {
  const { at } = useCues();
  return (
    <Cards
      cards={[
        {
          at: at("c-settings", "phase"),
          name: "Phase 2",
          example: "uv, settings",
          meaning: "The project",
          tone: "blue",
        },
        {
          at: at("c-tables", "phase"),
          name: "Phase 3",
          example: "SQLAlchemy, Alembic",
          meaning: "The tables and migrations",
          tone: "violet",
        },
        {
          at: at("c-lock", "phase"),
          name: "Phase 9",
          example: "row-level security",
          meaning: "The lock",
          tone: "amber",
        },
        {
          at: at("c-lock", "pipeline"),
          name: "Phase 7",
          example: "a pipeline",
          meaning: "Checks everything",
          tone: "green",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("w-early", "same"),
          left: "Search, agent, API",
          right: "They all use the same door",
          tone: "blue",
        },
        {
          at: at("w-fast", "minute."),
          left: "An empty database",
          right: "Changed in a minute",
          tone: "green",
        },
        {
          at: at("w-fast", "twelve"),
          left: "With 12,000 papers",
          right: "A plan, and a free weekend",
          tone: "amber",
        },
      ]}
    />
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("a-pipes", "pipes"),
          left: "The water pipes",
          right: "First, before the walls",
          tone: "blue",
        },
        { at: at("a-pipes", "painted."), left: "When the walls are painted", right: "Have fun", tone: "red" },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at } = useCues();
  return (
    <Diagram
      width={STAGE.width}
      height={540}
      nodes={[
        {
          id: "p",
          x: 0,
          y: 60,
          w: 440,
          h: 130,
          tone: "blue",
          at: at("d-papers", "paper"),
          title: "papers",
          detail: "name, team",
        },
        {
          id: "c",
          x: 620,
          y: 60,
          w: 440,
          h: 130,
          tone: "blue",
          at: at("d-chunks", "chunks,"),
          title: "chunks",
          detail: "section, page, text, vector",
        },
        {
          id: "j",
          x: 1240,
          y: 60,
          w: 440,
          h: 130,
          tone: "violet",
          at: at("d-jobs", "jobs"),
          title: "jobs",
          detail: "what the worker has to do",
        },
        {
          id: "r",
          x: 0,
          y: 390,
          w: 440,
          h: 130,
          tone: "green",
          at: at("d-research", "research"),
          title: "research",
          detail: "person, question, report",
        },
        {
          id: "a",
          x: 620,
          y: 390,
          w: 440,
          h: 130,
          tone: "amber",
          at: at("d-audit", "audit"),
          title: "audit",
          detail: "who read what: write only",
        },
      ]}
      edges={[{ from: "p", to: "c", at: at("d-chunks", "many"), tone: "blue" }]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="migrations/versions/0002_permissions.py"
      from={9}
      to={19}
      focus={[
        { lines: [9, 10, 11, 12], at: at("k-policy", "number"), tone: "blue" },
        { lines: [14, 15], at: at("k-chunks", "chunks."), tone: "green" },
        { lines: [17, 18], at: at("k-grants", "rights."), tone: "violet" },
        { lines: [19], at: at("k-grants", "audit"), tone: "amber" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="assistant/database.py"
      from={13}
      to={20}
      focus={[
        { lines: [14], at: at("l-person", "person."), tone: "blue" },
        { lines: [17, 18, 19], at: at("l-set", "tells"), tone: "violet" },
        { lines: [16], at: at("l-begin", "begin"), tone: "green" },
        { lines: [20], at: at("l-rule", "rule"), tone: "amber" },
      ]}
    />
  );
};

export const Migrate = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("g-owner", "owner"),
          left: "The migrations",
          right: "Run as the owner: postgres",
          tone: "amber",
        },
        {
          at: at("g-owner", "program"),
          left: "Our program",
          right: "Runs as the user: assistant",
          tone: "green",
        },
        { at: at("g-reason", "isn't"), left: "The owner", right: "Isn't stopped by the lock", tone: "red" },
      ]}
    />
  );
};

export const TerminalUp = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-tables") - 8}>
        <Terminals
          height={420}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "up", step: 0, at: at("t-up") },
                { session: "up", step: 1, at: at("t-up", "migrations") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("t-tables") - 8}>
        <Terminals
          height={480}
          panes={[{ title: "Terminal", plays: [{ session: "tables", step: 0, at: at("t-tables") }] }]}
        />
      </Layer>
    </>
  );
};

export const Tests = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("v-run") - 8}>
        <Demo
          filename="tests/test_permissions.py"
          from={15}
          to={29}
          focus={[
            { lines: [15, 16, 17, 18, 19], at: at("v-teams", "Jonas"), tone: "blue" },
            { lines: [22, 23, 24], at: at("v-nobody", "Without"), tone: "violet" },
            { lines: [27, 28, 29], at: at("v-nobody", "sneak"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={at("v-run") - 8}>
        <Terminals
          height={260}
          panes={[{ title: "Terminal", plays: [{ session: "test", step: 0, at: at("v-run") - 8 }] }]}
        />
      </Layer>
    </>
  );
};

export const TerminalOff = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={520}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "off", step: 0, at: at("r-off", "switch") },
            { session: "off", step: 1, at: at("r-red") },
          ],
        },
      ]}
    />
  );
};

export const Pipeline = () => {
  const { at } = useCues();
  return (
    <Demo
      filename=".github/workflows/check.yml"
      from={7}
      to={15}
      focus={[
        { lines: [11], at: at("p-steps", "real"), tone: "blue" },
        { lines: [14], at: at("p-steps", "migrations,"), tone: "violet" },
        { lines: [15], at: at("p-steps", "tests."), tone: "green" },
        { lines: [11], at: at("p-steps", "fake"), tone: "amber" },
      ]}
    />
  );
};

export const MistakeLater = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-later", "before"),
          left: "“Permissions before the launch”",
          right: "100 places to check",
          tone: "red",
        },
        { at: at("m-later", "attacker"), left: "The attacker", right: "Only needs one", tone: "amber" },
      ]}
    />
  );
};

export const MistakeOwner = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-owner", "postgres,"),
          left: "The program is postgres",
          right: "Everything works. Really everything",
          tone: "red",
        },
        { at: at("m-owner", "Yes."), left: "Its own user", right: "Only what it needs", tone: "green" },
      ]}
    />
  );
};

export const MistakeHand = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-hand", "hand"),
          left: "A column added by hand",
          right: "Now the migrations are lying",
          tone: "red",
        },
        { at: at("m-hand", "Every"), left: "Every change", right: "Is a file", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "research."), text: "The research table has no lock" },
        { at: at("e-task", "third"), text: "A third migration: only my own" },
        { at: at("e-task", "test"), text: "A test that tries to read someone else's" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("o-test") - 8}>
        <Demo
          filename="solution/0003_my_research.py"
          from={9}
          to={14}
          focus={[{ lines: [12, 13], at: at("o-policy", "person"), tone: "green" }]}
        />
      </Layer>
      <Layer at={at("o-test") - 8} until={at("o-run") - 8}>
        <Demo
          filename="solution/test_my_research.py"
          from={8}
          to={16}
          focus={[
            { lines: [9, 10], at: at("o-test", "Jonas"), tone: "blue" },
            { lines: [11, 12], at: at("o-test", "Maria"), tone: "red" },
            { lines: [13, 14], at: at("o-test", "finds", 2), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("o-run") - 8}>
        <Terminals
          height={400}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "solution", step: 0, at: at("o-run") - 8 },
                { session: "solution", step: 1, at: at("o-run", "five") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("z-one", "lock"), text: "The lock comes first, in the database" },
        { at: at("z-two", "door,"), text: "One door, and never without a person" },
        { at: at("z-three", "fail."), text: "A test has to be able to fail" },
      ]}
      next="Ingestion and search"
      nextAt={at("z-next")}
    />
  );
};
