import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Phrases,
  Recap,
  Timeline,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 5, episode 8" title="An ingestion pipeline" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-six", "six"), left: "Until now", right: "6 papers, a few seconds", tone: "neutral" },
            {
              at: at("i-many", "ten"),
              left: "A real customer",
              right: "10,000 documents, many hours",
              tone: "red",
            },
            {
              at: at("i-plan", "background,"),
              left: "Today",
              right: "In the background, and it can continue",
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
          at: at("c-pipe", "pipeline"),
          name: "Ingestion pipeline",
          example: "read → cut → embed → save",
          meaning: "The way from a file to searchable chunks",
          tone: "blue",
        },
        {
          at: at("c-queue", "queue"),
          name: "Job queue",
          example: "arviz, foolbox, hdbscan, …",
          meaning: "A list of work that has to be done",
          tone: "amber",
        },
        {
          at: at("c-worker", "worker"),
          name: "Worker",
          example: "uv run worker.py",
          meaning: "A program that does one job after the other",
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
      split={640}
      rows={[
        {
          at: at("w-wait", "waits,"),
          left: "Work in the request",
          right: "The user waits, the browser gives up",
          tone: "red",
        },
        { at: at("w-lost", "restarts"), left: "The server restarts", right: "The work is lost", tone: "red" },
        { at: at("w-now", "queue,"), left: "With a queue", right: "Answer now, work later", tone: "green" },
      ]}
    />
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      split={640}
      rows={[
        {
          at: at("a-order", "waiter"),
          left: "The waiter",
          right: "The API",
          body: "Takes the order, doesn't cook",
          tone: "blue",
        },
        {
          at: at("a-order", "piece"),
          left: "The paper in the kitchen",
          right: "The job queue",
          body: "It stays there, whatever happens",
          tone: "amber",
        },
        {
          at: at("a-cook", "cooks"),
          left: "The cooks",
          right: "The workers",
          body: "One, two, or more",
          tone: "green",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const [api, worker, ingest, done, second] = [
    at("r-api", "API"),
    at("r-worker", "worker."),
    at("r-ingest"),
    at("r-done"),
    at("r-second"),
  ];
  return (
    <Diagram
      width={STAGE.width}
      height={560}
      nodes={[
        {
          id: "api",
          x: 0,
          y: 40,
          w: 320,
          h: 150,
          title: "API",
          detail: "saves the file",
          tone: "blue",
          at: api,
          active: [[api + 8, end("r-api")]],
        },
        {
          id: "jobs",
          x: 620,
          y: 40,
          w: 420,
          h: 150,
          title: "jobs",
          detail: "a table in PostgreSQL",
          tone: "amber",
          at: at("r-api", "table"),
          active: [
            [at("r-api", "table") + 8, end("r-api")],
            [done + 10, end("r-done")],
          ],
        },
        {
          id: "worker",
          x: 1340,
          y: 40,
          w: 340,
          h: 150,
          title: "Worker",
          detail: "read, cut, embed",
          tone: "green",
          at: worker,
          active: [[ingest, end("r-ingest")]],
        },
        {
          id: "worker2",
          x: 1340,
          y: 380,
          w: 340,
          h: 150,
          title: "Worker 2",
          detail: "the same code",
          tone: "green",
          at: second,
        },
        {
          id: "chunks",
          x: 620,
          y: 380,
          w: 420,
          h: 150,
          title: "chunks",
          detail: "with embeddings",
          tone: "violet",
          at: at("r-ingest", "chunks.") - 10,
        },
      ]}
      edges={[
        {
          from: "api",
          to: "jobs",
          at: at("r-api", "adds"),
          label: "queued",
          flow: [at("r-api", "adds") + 20, end("r-api")],
        },
        {
          from: "jobs",
          to: "worker",
          at: at("r-worker", "takes"),
          tone: "green",
          label: "running / done",
          flow: [at("r-worker", "takes") + 20, end("r-worker")],
        },
        {
          from: "worker",
          to: "chunks",
          at: at("r-ingest", "saves"),
          tone: "violet",
          exit: "bottom",
          enter: "top",
          flow: [at("r-ingest", "saves") + 20, end("r-ingest")],
        },
        { from: "worker2", to: "chunks", at: second + 10, tone: "violet", exit: "left", enter: "right" },
      ]}
    />
  );
};

export const CodeJob = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="models.py"
      from={27}
      to={35}
      focus={[
        { lines: [31, 32], at: at("k-table", "paper,"), tone: "blue" },
        { lines: [33, 34, 35], at: at("k-attempts", "attempts,"), tone: "amber" },
      ]}
    />
  );
};

export const LinesClaim = () => {
  const { at } = useCues();
  const run = at("l-run");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="worker.py"
          from={15}
          to={24}
          focus={[
            { lines: [20, 21, 22], at: at("l-oldest", "oldest"), tone: "blue" },
            { lines: [23], at: at("l-lock"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Demo
          filename="worker.py"
          from={25}
          to={29}
          focus={[
            { lines: [26, 27], at: run + 4, tone: "green" },
            { lines: [28], at: at("l-run", "commit,"), tone: "violet" },
          ]}
        />
      </Layer>
    </>
  );
};

export const LinesRun = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="worker.py"
      from={37}
      to={46}
      focus={[
        { lines: [38, 39], at: at("m-try", "work."), tone: "green" },
        { lines: [44], at: at("m-commit", "one"), tone: "violet" },
        { lines: [40, 41, 42, 43], at: at("m-error"), tone: "red" },
      ]}
    />
  );
};

export const LinesAgain = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="ingest.py"
      from={19}
      to={23}
      focus={[
        { lines: [22], at: at("n-again", "delete"), tone: "amber" },
        { lines: [22, 23], at: at("n-idem"), tone: "green" },
      ]}
    />
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const status = at("t-status");
  return (
    <>
      <Layer at={4} until={status}>
        <Terminals
          height={330}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "queue", at: at("t-queue") },
                { session: "crash", at: at("t-crash") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={status}>
        <Terminals
          height={560}
          panes={[{ title: "Terminal", plays: [{ session: "status", at: status - 30 }] }]}
        />
      </Layer>
    </>
  );
};

export const TerminalResume = () => {
  const { at } = useCues();
  const count = at("o-count");
  return (
    <>
      <Layer at={4} until={count}>
        <Terminals
          height={480}
          panes={[{ title: "Terminal", plays: [{ session: "resume", at: at("o-start") }] }]}
        />
      </Layer>
      <Layer at={count}>
        <Terminals
          height={520}
          panes={[{ title: "Terminal", plays: [{ session: "count", at: count - 30 }] }]}
        />
      </Layer>
    </>
  );
};

export const Upload = () => {
  const { at } = useCues();
  const out = at("f-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="main.py"
          from={18}
          to={28}
          focus={[
            { lines: [23], at: at("f-code", "save"), tone: "blue" },
            { lines: [25, 26, 27], at: at("f-code", "add"), tone: "amber" },
            { lines: [18], at: at("f-code", "answer"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={230}
          panes={[{ title: "Terminal", plays: [{ session: "upload", at: out - 40 }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeMark = () => {
  const { at } = useCues();
  return (
    <Rows
      split={640}
      rows={[
        {
          at: at("x-early", "mark"),
          left: "1. done, 2. chunks",
          right: "A crash in between: missing forever",
          tone: "red",
        },
        {
          at: at("x-fix", "both"),
          left: "Both in one transaction",
          right: "Everything, or nothing",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeForever = () => {
  const { at } = useCues();
  return (
    <Rows
      split={640}
      rows={[
        { at: at("y-forever", "broken"), left: "A broken file", right: "Will never work", tone: "amber" },
        { at: at("y-forever", "Without"), left: "No limit", right: "All night, the same file", tone: "red" },
        {
          at: at("y-forever", "nothing"),
          left: "MAX_ATTEMPTS = 3",
          right: "Then a person has a look",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeTime = () => {
  const { at } = useCues();
  const s = at("z-short", "But");
  return (
    <>
      <Timeline
        max={90}
        ticks={[0, 30, 60, 90]}
        unit=" s"
        width={STAGE.width}
        labelWidth={260}
        rowHeight={110}
        lanes={[
          { label: "Worker 1", bars: [{ from: 0, to: 60, label: "a big document", tone: "blue", at: s }] },
          {
            label: "Worker 2",
            bars: [
              {
                from: 30,
                to: 90,
                label: "the same document again",
                tone: "red",
                at: at("z-short", "second"),
              },
            ],
          },
        ]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 420 }}>
        <Phrases
          lines={[{ at: at("z-long", "much"), text: "Much longer than your slowest job", tone: "green" }]}
        />
      </div>
    </>
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-do", "endpoint"), text: "GET /jobs/{job_id} returns the status" },
        { at: at("e-do", "no"), text: "No such job? Return a 404" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const out = at("s-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="solution.py"
          from={31}
          to={37}
          focus={[
            { lines: [34], at: at("s-code", "get"), tone: "blue" },
            { lines: [37], at: at("s-code", "return"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={260}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "solution", step: 0, at: out - 20 },
                { session: "solution", step: 1, at: at("s-out", "And") },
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
        { at: at("u-one"), text: "Slow work belongs into a queue" },
        { at: at("u-two"), text: "Take a job with a lock, commit result and status together" },
        { at: at("u-three"), text: "Every job can fail, and every job can run twice" },
      ]}
      next="Phase 6, agents"
      nextAt={at("u-next", "agents.")}
    />
  );
};
