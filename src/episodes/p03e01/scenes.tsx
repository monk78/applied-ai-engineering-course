import { AbsoluteFill } from "remotion";
import {
  Cards,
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
  Walkthrough,
} from "../../components";
import { useCues } from "../../lib/scene";
import { STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 3, episode 1" title="Why databases exist" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          mono
          split={520}
          rowHeight={118}
          rows={[
            {
              at: at("intro-one", "Anna"),
              left: "Anna adds LoRA",
              right: '["Adam", "BERT", "LoRA"]',
              tone: "blue",
            },
            {
              at: at("intro-one", "Ben"),
              left: "Ben adds RAG",
              right: '["Adam", "BERT", "RAG"]',
              tone: "violet",
            },
            {
              at: at("intro-one", "gone."),
              left: "Afterwards",
              right: '["Adam", "BERT", "RAG"]',
              tone: "red",
            },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at } = useCues();
  return (
    <Cards
      cards={[
        {
          at: at("c-database"),
          name: "Database",
          example: "a program that keeps data",
          meaning: "Safely, and for many people at once",
          tone: "blue",
        },
        {
          at: at("c-postgres"),
          name: "PostgreSQL",
          example: "papers: title, year",
          meaning: "Free. Tables with columns and rows",
          tone: "violet",
        },
        {
          at: at("c-container", "image"),
          name: "Image, container",
          example: "postgres:19",
          meaning: "The package, and the package while it runs",
          tone: "green",
        },
        {
          at: at("c-psql"),
          name: "psql",
          example: "assistant=#",
          meaning: "Talks to the database by hand",
          tone: "amber",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="two_people.py"
      from={6}
      layout="side"
      focus={[
        { lines: [6, 7], at: at("w-code", "Both"), tone: "blue" },
        { lines: [9, 10], at: at("w-code", "adds", 1), tone: "green" },
        { lines: [12, 13], at: at("w-code", "Ben", 2), tone: "red" },
      ]}
      plays={[
        { session: "file", at: 20 },
        { session: "file", step: 1, at: at("w-run") - 24 },
      ]}
    />
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      rows={[
        {
          at: at("a-open", "safe"),
          left: "An open safe in a busy hall",
          right: "A file",
          body: "Everybody writes in the same book",
          tone: "red",
        },
        {
          at: at("a-clerk", "clerk."),
          left: "The bank clerk",
          right: "A database",
          body: "You say what you want",
          tone: "blue",
        },
        {
          at: at("a-rules", "checks"),
          left: "“Done.”",
          right: "Checked, and written down",
          body: "And only then confirmed",
          tone: "green",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const [app, container, volume] = [at("f-app"), at("f-container"), at("f-volume")];
  const psql = at("f-app", "psql.");
  const last = end("f-volume");
  return (
    <Diagram
      width={STAGE.width}
      height={600}
      nodes={[
        {
          id: "app",
          x: 0,
          y: 20,
          w: 420,
          h: 170,
          title: "Our API",
          detail: "later",
          tone: "blue",
          at: at("f-app", "Later,"),
        },
        { id: "psql", x: 0, y: 330, w: 420, h: 170, title: "psql", detail: "today", tone: "amber", at: psql },
        {
          id: "db",
          x: 680,
          y: 175,
          w: 460,
          h: 170,
          title: "PostgreSQL",
          detail: "in a container, port 5432",
          tone: "violet",
          at: app,
          active: [[container, volume]],
        },
        {
          id: "volume",
          x: 1330,
          y: 175,
          w: 350,
          h: 170,
          title: "Volume",
          detail: "papers: this stays",
          tone: "green",
          at: at("f-volume", "volume."),
          active: [[at("f-volume", "volume."), last]],
        },
      ]}
      edges={[
        { from: "app", to: "db", tone: "blue", dashed: true, at: at("f-app", "Later,") + 8 },
        { from: "psql", to: "db", label: "5432 → 5432", tone: "amber", at: psql + 8, flow: [psql + 8, last] },
        {
          from: "db",
          to: "volume",
          tone: "green",
          at: at("f-volume", "volume.") + 8,
          flow: [at("f-volume", "volume.") + 8, last],
        },
      ]}
    />
  );
};

export const Compose = () => (
  <Walkthrough
    filename="compose.yaml"
    from={1}
    to={8}
    notes={[
      {
        beat: "l-image",
        lines: [1, 2, 3],
        title: "What should run",
        body: "PostgreSQL 19, called db.",
        tone: "violet",
      },
      { beat: "l-ports", lines: [4, 5], title: "The door", body: "Your computer : container", tone: "blue" },
    ]}
  />
);

export const Lines = () => (
  <Walkthrough
    filename="compose.yaml"
    from={6}
    notes={[
      {
        beat: "l-env",
        lines: [6, 7, 8],
        title: "User and password",
        body: "Only for your own computer.",
        tone: "amber",
      },
      {
        beat: "l-volume",
        lines: [9, 10, 15, 16],
        title: "The volume",
        body: "The data stays outside.",
        tone: "green",
      },
      {
        beat: "l-health",
        lines: [11, 12, 13],
        title: "Are you ready?",
        body: "Every two seconds.",
        tone: "blue",
      },
    ]}
  />
);

export const Terminal = () => {
  const { at } = useCues();
  const table = at("t-table");
  const insert = at("t-insert");
  return (
    <>
      <Layer at={4} until={table}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "up", at: 8 }] }]} />
      </Layer>
      <Layer at={table} until={insert}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "psql", at: table + 4 },
                { session: "psql", step: 1, at: at("t-table", "create") - 10 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={insert}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "psql", step: 2, at: insert + 4 },
                { session: "psql", step: 3, at: at("t-insert", "ask") },
                { session: "psql", step: 4, at: at("t-rule", "wrong:") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Two = () => {
  const { at } = useCues();
  const crash = at("b-crash");
  return (
    <>
      <Layer at={4} until={crash}>
        <Terminals
          panes={[
            { title: "Anna", plays: [{ session: "anna", at: at("b-both", "Anna") - 10 }] },
            {
              title: "Ben",
              plays: [
                { session: "ben", at: at("b-both", "Ben") - 10 },
                { session: "ben", step: 1, at: at("b-both", "looks.") - 24 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={crash}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "crash", at: at("b-crash", "kill") - 6 },
                { session: "crash", step: 1, at: at("b-crash", "start") - 6 },
                { session: "crash", step: 2, at: at("b-crash", "count.") - 40 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeVolume = () => {
  const { at } = useCues();
  return (
    <Terminals
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "gone", at: at("m1-code", "Here") - 20 },
            { session: "gone", step: 1, at: at("m1-code", "remove") - 6 },
            { session: "gone", step: 2, at: at("m1-code", "start") - 6 },
            { session: "gone", step: 4, at: at("m1-error") - 30 },
          ],
        },
      ]}
    />
  );
};

export const MistakeSemicolon = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={490}
        panes={[
          {
            title: "Terminal",
            plays: [
              { session: "semicolon", at: at("m2-code", "type") - 6 },
              { session: "semicolon", step: 1, at: at("m2-error", "Type") - 6 },
            ],
          },
        ]}
      />
      <Phrases
        lines={[
          {
            at: at("m2-error", "equals"),
            text: (
              <>
                <Mono>assistant=#</Mono> a new command
              </>
            ),
          },
          {
            at: at("m2-error", "dash."),
            text: (
              <>
                <Mono>assistant-#</Mono> still waiting for the rest
              </>
            ),
            tone: "amber",
          },
        ]}
      />
    </>
  );
};

export const MistakePort = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        panes={[{ title: "Terminal", plays: [{ session: "port", at: at("m3-code", "second") - 20 }] }]}
      />
      <Phrases
        lines={[
          {
            at: at("m3-error", "Stop"),
            text: (
              <>
                Stop the old one: <Mono>docker ps</Mono>, then <Mono>docker stop</Mono>
              </>
            ),
          },
          {
            at: at("m3-error", "another"),
            text: (
              <>
                Or another door: <Mono>"5433:5432"</Mono>
              </>
            ),
            tone: "green",
          },
        ]}
      />
    </>
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-start", "second"), text: "A second database, only for tests" },
        { at: at("e-second"), text: "Its own name and its own port" },
        { at: at("e-second", "volume?"), text: "Does it need a volume?" },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const run = at("z-run");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="solution.yaml"
          title="compose.yaml"
          from={14}
          to={24}
          focus={[
            { lines: [15], at: at("z-code", "called"), tone: "violet" },
            { lines: [17, 18], at: at("z-code", "door"), tone: "blue" },
            { lines: [], at: at("z-code", "volume,") },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "solution", at: run + 4 },
                { session: "solution", step: 1, at: at("z-run", "ask") - 6 },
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
        { at: at("sum-1", "file"), text: "A file is for one. A database is for many" },
        { at: at("sum-2"), text: "It checks types, and survives a crash" },
        { at: at("sum-3"), text: "Image: package. Container: running. Volume: stays" },
        {
          at: at("sum-4"),
          text: (
            <>
              psql is silent? Look for the <Mono>;</Mono>
            </>
          ),
        },
      ]}
      nextAt={at("sum-next", "next")}
      next="SQL from scratch"
    />
  );
};
