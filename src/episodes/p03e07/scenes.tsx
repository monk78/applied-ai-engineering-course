import { AbsoluteFill } from "remotion";
import {
  type FocusStep,
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Mono,
  Recap,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { STAGE } from "../../theme/tokens";

const MODELS = "src/research_assistant/models.py";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 3, episode 7" title="Migrations with Alembic" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "real"),
              left: "A database in use",
              right: "One more column, please",
              tone: "blue",
            },
            {
              at: at("i-bad", "Delete"),
              left: "Delete and create again",
              right: "All papers are gone",
              tone: "red",
            },
            {
              at: at("i-plan", "Step"),
              left: "A migration",
              right: "One step, with a way back",
              tone: "green",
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
          at: at("c-migration", "migration"),
          name: "Migration",
          example: "0002_add_read.py",
          meaning: "Changes the schema by one step",
          tone: "blue",
        },
        {
          at: at("c-up"),
          name: "Two directions",
          example: "upgrade()  downgrade()",
          meaning: "Make the change, take it back",
          tone: "violet",
        },
        {
          at: at("c-chain"),
          name: "A chain",
          example: "0001 → 0002 → 0003",
          meaning: "Each one knows the one before",
          tone: "amber",
        },
        {
          at: at("c-alembic"),
          name: "Alembic",
          example: "uv add alembic",
          meaning: "Reads our SQLAlchemy models",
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
        { at: at("w-hand", "laptop."), left: "Your laptop", right: "ALTER TABLE, by hand", tone: "blue" },
        {
          at: at("w-many"),
          left: "Colleague, tests, customers",
          right: "Did somebody do it there, too?",
          tone: "red",
        },
        {
          at: at("w-drift", "With"),
          left: "With migrations",
          right: "The same steps, in the same order",
          tone: "green",
        },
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
          at: at("a-house", "door."),
          left: "A house gets a door",
          right: "A table gets a column",
          body: "Without tearing it down",
          tone: "blue",
        },
        {
          at: at("a-plan", "instruction:"),
          left: "The instruction",
          right: "The migration",
          body: "Everyone with this house can follow it",
          tone: "violet",
        },
        {
          at: at("a-list", "list,"),
          left: "The list on the wall",
          right: "alembic_version",
          body: "Which steps are done",
          tone: "green",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const node = { w: 400, h: 180 } as const;
  const [compare, read, up] = [at("f-compare"), at("f-read"), at("f-up")];
  return (
    <Diagram
      width={STAGE.width}
      height={620}
      nodes={[
        {
          ...node,
          id: "models",
          x: 0,
          y: 20,
          title: "Models",
          detail: "how it should be",
          tone: "blue",
          at: at("f-models", "models."),
        },
        {
          ...node,
          id: "db",
          x: 0,
          y: 400,
          title: "Database",
          detail: "how it is today",
          icon: "database",
          tone: "green",
          at: at("f-db", "database."),
        },
        {
          ...node,
          id: "alembic",
          x: 640,
          y: 20,
          title: "Alembic",
          detail: "compares",
          tone: "violet",
          at: compare,
        },
        {
          ...node,
          id: "file",
          x: 1280,
          y: 20,
          title: "Migration",
          detail: "the difference",
          icon: "file",
          tone: "amber",
          at: at("f-compare", "writes"),
        },
        { ...node, id: "you", x: 1280, y: 400, title: "You", detail: "read it", tone: "blue", at: read },
        {
          ...node,
          id: "upgrade",
          x: 640,
          y: 400,
          title: "upgrade",
          detail: "and remember where we are",
          tone: "green",
          at: up,
        },
      ]}
      edges={[
        { from: "models", to: "alembic", at: compare + 8, flow: [compare + 16, at("f-compare", "writes")] },
        {
          from: "db",
          to: "alembic",
          at: compare + 8,
          exit: "right",
          enter: "left",
          shift: 40,
          tone: "green",
          flow: [compare + 16, at("f-compare", "writes")],
        },
        {
          from: "alembic",
          to: "file",
          at: at("f-compare", "writes") + 8,
          flow: [at("f-compare", "writes") + 14, read],
        },
        { from: "file", to: "you", at: read + 8, exit: "bottom", enter: "top" },
        { from: "you", to: "upgrade", at: up + 8, exit: "left", enter: "right" },
        {
          from: "upgrade",
          to: "db",
          at: up + 20,
          exit: "left",
          enter: "right",
          tone: "green",
          flow: [up + 30, end("f-up")],
        },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  const env = at("k-env");
  return (
    <>
      <Layer at={4} until={env}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "init", at: at("k-init", "Alembic") - 10 }] }]}
        />
      </Layer>
      <Layer at={env}>
        <Demo
          filename="env.py"
          title="migrations/env.py"
          from={5}
          to={16}
          focus={[
            { lines: [5, 12], at: at("k-engine"), tone: "blue" },
            { lines: [6, 13], at: at("k-meta"), tone: "violet" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  const [open, up, know, down] = [at("l-id"), at("l-up"), at("l-up", "You"), at("l-down")];
  const shown = (from: number, to: number, focus: FocusStep[] = []) => (
    <Demo
      filename="snapshots/0001_create_papers_and_chunks.py"
      title="0001_create_papers_and_chunks.py"
      from={from}
      to={to}
      focus={focus}
    />
  );
  return (
    <>
      <Layer at={4} until={open}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [{ session: "first", at: 10 }],
            },
          ]}
        />
      </Layer>
      <Layer at={open} until={up}>
        {shown(14, 18, [
          { lines: [15], at: at("l-id", "own"), tone: "blue" },
          { lines: [16], at: at("l-id", "before."), tone: "violet" },
          { lines: [15], at: at("l-id", "Usually,"), tone: "blue" },
        ])}
      </Layer>
      <Layer at={up} until={know}>
        {shown(21, 31)}
      </Layer>
      <Layer at={know} until={down}>
        {shown(32, 38)}
      </Layer>
      <Layer at={down}>
        {shown(42, 47, [
          { lines: [45], at: at("l-down", "chunks"), tone: "amber" },
          { lines: [46], at: at("l-down", "papers."), tone: "blue" },
        ])}
      </Layer>
    </>
  );
};

export const Upgrade = () => {
  const { at } = useCues();
  return (
    <Terminals
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "upgrade", at: at("u-run", "Upgrade") - 10 },
            { session: "upgrade", step: 1, at: at("u-look") - 30 },
            { session: "upgrade", step: 2, at: at("u-fill") },
          ],
        },
      ]}
    />
  );
};

export const MistakeNull = () => {
  const { at } = useCues();
  const [gen, fix, ok] = [at("m1-gen"), at("m1-fix"), at("m1-fix", "false.") - 6];
  return (
    <>
      <Layer at={4} until={gen}>
        <Demo
          filename="models_read.py"
          title={MODELS}
          from={9}
          to={16}
          layout="stack"
          focus={[{ lines: [16], at: at("m1-model", "column"), tone: "amber" }]}
          plays={[{ session: "second", at: at("m1-model", "generate") - 40 }]}
        />
      </Layer>
      <Layer at={gen} until={fix}>
        <Demo
          filename="snapshots/0002_generated.py"
          title="0002_add_read.py"
          from={21}
          to={25}
          layout="stack"
          focus={[{ lines: [24], at: gen + 6, tone: "amber" }]}
          plays={[{ session: "broken", at: at("m1-fail") - 14 }]}
        />
      </Layer>
      <Layer at={fix} until={ok}>
        <Demo
          filename="snapshots/0002_add_read.py"
          title="0002_add_read.py"
          from={21}
          to={25}
          focus={[{ lines: [24], at: fix + 6, tone: "green" }]}
        />
      </Layer>
      <Layer at={ok}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "fixed", at: ok + 2 },
                { session: "fixed", step: 1, at: ok + 4 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeRename = () => {
  const { at } = useCues();
  const [loss, fix] = [at("m2-loss"), at("m2-fix")];
  return (
    <>
      <Layer at={4} until={loss}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "rename", at: at("m2-model", "rename") }] }]}
        />
      </Layer>
      <Layer at={loss} until={fix}>
        <Demo
          filename="snapshots/0003_wrong.py"
          title="0003_rename_pages.py"
          from={21}
          to={24}
          focus={[{ lines: [24], at: at("m2-loss", "deletes"), tone: "red" }]}
        />
      </Layer>
      <Layer at={fix}>
        <Demo
          filename="snapshots/0003_right.py"
          title="0003_rename_pages.py"
          from={21}
          to={28}
          focus={[{ lines: [23], at: at("m2-fix", "Alter"), tone: "green" }]}
        />
      </Layer>
    </>
  );
};

export const MistakeOld = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("m3-change", "correct"),
          left: "You correct 0001",
          right: "Your new database: correct",
          tone: "amber",
        },
        {
          at: at("m3-others", "colleague"),
          left: "Your colleague ran it already",
          right: "It never runs again: different",
          tone: "red",
        },
        {
          at: at("m3-rule", "never"),
          left: "Shared means finished",
          right: "Write 0004 instead",
          tone: "green",
        },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        {
          at: at("x-task", "Add"),
          text: (
            <>
              Add <Mono>doi</Mono> to the paper. It may be missing
            </>
          ),
        },
        { at: at("x-index"), text: "It needs an index" },
        { at: at("x-run"), text: "Generate, read, upgrade" },
        { at: at("x-check"), text: "Which command says that models and database agree?" },
      ]}
      pauseAt={at("x-pause")}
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
          filename="snapshots/0003_add_doi.py"
          title="0003_add_doi.py"
          from={21}
          to={34}
          focus={[
            { lines: [24], at: at("z-file", "column,"), tone: "blue" },
            { lines: [25], at: at("z-file", "index."), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "solution", step: 1, at: run + 2 },
                { session: "solution", step: 2, at: at("z-run", "alembic") - 10 },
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
        { at: at("r-one"), text: "A migration is one step, with a way back" },
        { at: at("r-two"), text: "Alembic writes the draft. You read it" },
        { at: at("r-three"), text: "Think of existing rows. Never change a shared migration" },
      ]}
      next="connecting FastAPI and PostgreSQL"
      nextAt={at("r-next")}
    />
  );
};
