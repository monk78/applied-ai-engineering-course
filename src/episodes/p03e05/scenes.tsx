import { AbsoluteFill } from "remotion";
import {
  type FocusStep,
  Cards,
  Chain,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Mono,
  Phrases,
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
      <EpisodeTitle kicker="Phase 3, episode 5" title="SQLAlchemy models" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-hook", "SQL,"), left: "CREATE TABLE papers", right: "SQL", tone: "blue" },
            { at: at("i-hook", "classes."), left: "class Paper", right: "Python", tone: "violet" },
            { at: at("i-end"), left: "x' OR 'a' = 'a", right: "Never part of a query", tone: "red" },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};
export const Driver = () => {
  const { at, end } = useCues();
  const code = at("d-connect");
  return (
    <>
      <Layer at={4} until={code}>
        <Chain
          end={end("d-psy")}
          steps={[
            { at: at("d-what", "Python"), title: "Your Python code", tone: "blue" },
            { at: at("d-psy", "psycopg."), title: "psycopg, the driver", tone: "violet" },
            { at: at("d-psy", "PostgreSQL,"), title: "PostgreSQL", tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={code}>
        <Demo
          filename="driver.py"
          layout="stack"
          focus={[
            { lines: [3], at: at("d-connect", "address."), tone: "blue" },
            { lines: [6], at: at("d-exec"), tone: "violet" },
            { lines: [8], at: at("d-row"), tone: "amber" },
          ]}
          plays={[{ session: "driver", at: at("d-exec", "back") - 30 }]}
        />
      </Layer>
    </>
  );
};
export const Orm = () => {
  const { at } = useCues();
  const tool = at("o-orm");
  return (
    <>
      <Layer at={4} until={tool}>
        <Rows
          split={860}
          rows={[
            { at: at("o-gap", "objects."), left: "Our program", right: "paper.title", tone: "blue" },
            { at: at("o-gap", "database"), left: "The database", right: "1 | BERT | 2018", tone: "green" },
            {
              at: at("o-hand", "translate,"),
              left: "In every function, by hand",
              right: "Paper(id=row[0], ...)",
              tone: "red",
            },
          ]}
        />
      </Layer>
      <Layer at={tool}>
        <Cards
          cards={[
            {
              at: at("o-orm", "ORM."),
              name: "ORM",
              example: "object relational mapper",
              meaning: "Rows become objects, and back",
              tone: "blue",
            },
            {
              at: at("o-sa", "SQLAlchemy."),
              name: "SQLAlchemy",
              example: "import sqlalchemy",
              meaning: "The best known one in Python",
              tone: "violet",
            },
            {
              at: at("o-still", "writes"),
              name: "SQL is still there",
              example: "SELECT papers.id, papers.title ...",
              meaning: "It writes it. You can read it",
              tone: "green",
            },
          ]}
        />
      </Layer>
    </>
  );
};
export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      rows={[
        {
          at: at("a-form", "form,"),
          left: "The printed form",
          right: "The class",
          body: "Which fields exist, and which are required",
          tone: "blue",
        },
        {
          at: at("a-class", "filled"),
          left: "One filled in form",
          right: "One object",
          body: "A single paper",
          tone: "violet",
        },
        {
          at: at("a-drawer", "drawer,"),
          left: "The drawer",
          right: "The table",
          body: "All of them",
          tone: "green",
        },
      ]}
    />
  );
};
export const Engine = () => {
  const { at, end } = useCues();
  const node = { y: 40, w: 330, h: 190 } as const;
  const [sa, engine, driver] = [at("e-sa"), at("e-engine"), at("e-driver")];
  const back = at("e-driver", "brings");
  return (
    <Diagram
      width={STAGE.width}
      height={600}
      nodes={[
        {
          ...node,
          id: "code",
          x: 0,
          title: "Your code",
          detail: "Paper, Chunk",
          tone: "blue",
          at: at("e-model", "code"),
        },
        { ...node, id: "sa", x: 450, title: "SQLAlchemy", detail: "writes the SQL", tone: "violet", at: sa },
        {
          ...node,
          id: "engine",
          x: 900,
          title: "Engine",
          detail: "address, connections",
          tone: "amber",
          at: engine,
        },
        { ...node, id: "driver", x: 1350, title: "psycopg", detail: "the driver", tone: "blue", at: driver },
        {
          ...node,
          id: "db",
          x: 1350,
          y: 390,
          title: "PostgreSQL",
          detail: "the tables",
          icon: "database",
          tone: "green",
          at: at("e-driver", "PostgreSQL,") - 12,
        },
      ]}
      edges={[
        { from: "code", to: "sa", at: sa + 8, label: "objects", flow: [sa + 20, engine] },
        { from: "sa", to: "engine", at: engine + 8, label: "SQL", flow: [engine + 20, driver] },
        { from: "engine", to: "driver", at: driver + 8, flow: [driver + 20, end("e-driver")] },
        {
          from: "driver",
          to: "db",
          at: at("e-driver", "PostgreSQL,"),
          shift: -60,
          exit: "bottom",
          enter: "top",
          label: "SQL",
        },
        {
          from: "db",
          to: "driver",
          at: back,
          shift: 60,
          exit: "top",
          enter: "bottom",
          label: "rows",
          tone: "green",
          flow: [back + 10, end("e-driver")],
        },
      ]}
    />
  );
};
export const Code = () => {
  const { at } = useCues();
  const model = at("c-base");
  return (
    <>
      <Layer at={4} until={model}>
        <Demo
          filename="src/research_assistant/database.py"
          title="database.py"
          focus={[{ lines: [4], at: at("c-engine", "address"), tone: "blue" }]}
        />
        <Phrases
          lines={[
            { at: at("c-engine", "database"), text: "postgresql: which database", tone: "green" },
            { at: at("c-engine", "driver."), text: "+psycopg: which driver", tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={model}>
        <Demo
          filename="src/research_assistant/models.py"
          title="models.py"
          from={5}
          to={16}
          focus={[
            { lines: [5, 6], at: model + 4, tone: "amber" },
            { lines: [9, 10], at: at("c-paper"), tone: "blue" },
            { lines: [12, 13, 14, 15], at: at("c-map"), tone: "violet" },
          ]}
        />
      </Layer>
    </>
  );
};
export const Lines = () => {
  const { at } = useCues();
  const chunk = at("l-fk");
  const back = at("l-rel");
  const lines = (from: number, to: number, focus: FocusStep[]) => (
    <Demo filename="src/research_assistant/models.py" title="models.py" from={from} to={to} focus={focus} />
  );
  return (
    <>
      <Layer at={4} until={chunk}>
        {lines(9, 16, [
          { lines: [12], at: at("l-id"), tone: "blue" },
          { lines: [13], at: at("l-title"), tone: "violet" },
          { lines: [14], at: at("l-year"), tone: "green" },
          { lines: [15], at: at("l-pages"), tone: "amber" },
        ])}
      </Layer>
      <Layer at={chunk} until={back}>
        {lines(19, 25, [{ lines: [23], at: at("l-fk", "foreign"), tone: "blue" }])}
      </Layer>
      <Layer at={back}>{lines(9, 25, [{ lines: [16, 25], at: back + 4, tone: "violet" }])}</Layer>
    </>
  );
};

export const Sql = () => {
  const { at } = useCues();
  const create = at("s-create");
  return (
    <>
      <Layer at={4} until={create}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "sql", at: at("s-show", "print") - 20 }] }]}
        />
      </Layer>
      <Layer at={create}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "create", at: create + 6 },
                { session: "psql", at: at("s-check") - 10 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};
export const Use = () => {
  const { at } = useCues();
  const run = at("u-run") - 10;
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="first_papers.py"
          from={7}
          to={16}
          focus={[
            { lines: [8, 9], at: at("u-new", "create"), tone: "blue" },
            { lines: [7, 10, 11], at: at("u-session"), tone: "amber" },
            { lines: [13], at: at("u-select"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Demo
          filename="first_papers.py"
          from={13}
          to={16}
          layout="stack"
          focus={[
            { lines: [14], at: run + 6, tone: "violet" },
            { lines: [15, 16], at: at("u-run", "loop"), tone: "green" },
          ]}
          plays={[{ session: "first", at: run + 6 }]}
        />
      </Layer>
    </>
  );
};
export const MistakeInject = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="injection.py"
      from={4}
      to={12}
      layout="stack"
      focus={[
        { lines: [7], at: at("m1-code", "query"), tone: "red" },
        { lines: [4], at: at("m1-quote"), tone: "amber" },
        { lines: [7, 8], at: at("m1-all"), tone: "red" },
        { lines: [10, 11], at: at("m1-fix"), tone: "green" },
      ]}
      plays={[{ session: "injection", at: at("m1-all", "gets") - 40 }]}
    />
  );
};
export const MistakeColumn = () => {
  const { at } = useCues();
  const run = at("m2-add", "call") - 14;
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="models_read.py"
          title="models.py"
          from={9}
          to={17}
          focus={[{ lines: [16], at: at("m2-add", "column"), tone: "amber" }]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals
          height={470}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "column", at: run + 6 },
                { session: "column", step: 1, at: at("m2-error") - 20 },
              ],
            },
          ]}
        />
        <Phrases
          lines={[
            { at: at("m2-nothing", "only"), text: "create_all creates. It never changes", tone: "amber" },
            { at: at("m2-error", "migrations,"), text: "Changing a table: a migration", tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};
export const MistakeLate = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="late.py"
      layout="stack"
      focus={[
        { lines: [3], at: at("m3-wrong", "password"), tone: "red" },
        { lines: [6, 7], at: at("m3-late", "only"), tone: "amber" },
      ]}
      plays={[{ session: "late", at: at("m3-late") - 20 }]}
    />
  );
};
export const Exercise = () => {
  const { at, end } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        {
          at: at("x-task", "model"),
          text: <>A model for authors: a unique name, and a website that may be missing</>,
        },
        { at: at("x-time"), text: <>The moment it was added, filled in by the database</> },
        {
          at: at("x-hint"),
          text: (
            <>
              Look for <Mono>server_default</Mono>
            </>
          ),
        },
      ]}
      pauseAt={end("x-hint")}
    />
  );
};
export const Solution = () => {
  const { at } = useCues();
  const sql = at("z-sql");
  return (
    <>
      <Layer at={4} until={sql}>
        <Demo
          filename="solution.py"
          from={11}
          to={19}
          focus={[
            { lines: [16], at: at("z-code", "website"), tone: "amber" },
            { lines: [17, 18, 19], at: at("z-code", "server"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={sql}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "solution", at: sql + 2 }] }]} />
      </Layer>
    </>
  );
};
export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("r-one"), text: <>A driver talks to the database. An ORM maps classes and tables</> },
        { at: at("r-two"), text: <>Types become columns, relationships connect them</> },
        { at: at("r-three"), text: <>Values always travel as parameters</> },
      ]}
      next="sessions and queries"
      nextAt={at("r-next")}
    />
  );
};
