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

const DATABASE = "src/research_assistant/database.py";
const ROUTER = "src/research_assistant/routers/papers.py";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 3, episode 8" title="Connecting FastAPI and PostgreSQL" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "forgot"),
              left: "Restart the server",
              right: "All papers are gone",
              tone: "red",
            },
            {
              at: at("i-parts", "FastAPI,"),
              left: "FastAPI + PostgreSQL",
              right: "It remembers",
              tone: "green",
            },
            { at: at("i-plan"), left: "Tests", right: "Against a real database", tone: "blue" },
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
          at: at("c-pool"),
          name: "Connection pool",
          example: "pool_size=5",
          meaning: "Open connections, ready to be borrowed",
          tone: "blue",
        },
        {
          at: at("c-session"),
          name: "One session per request",
          example: "Depends(get_session)",
          meaning: "Fresh at the start, closed at the end",
          tone: "violet",
        },
        {
          at: at("c-test"),
          name: "Test database",
          example: "createdb test",
          meaning: "Tests may break anything there",
          tone: "green",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  const measure = at("w-measure");
  return (
    <>
      <Layer at={4} until={measure}>
        <Rows
          split={620}
          rows={[
            {
              at: at("w-new", "network"),
              left: "A network trip",
              right: "Hello, are you there?",
              tone: "blue",
            },
            { at: at("w-new", "password"), left: "A password check", right: "Who are you?", tone: "violet" },
            {
              at: at("w-new", "starts"),
              left: "A new process",
              right: "Inside the database, just for you",
              tone: "amber",
            },
          ]}
        />
      </Layer>
      <Layer at={measure} until={at("w-measure", "With") - 10}>
        <Demo
          filename="measure.py"
          from={10}
          to={23}
          focus={[
            { lines: [16, 17, 18], at: at("w-measure", "same"), tone: "blue" },
            { lines: [22, 23], at: at("w-measure", "times.") - 10, tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={at("w-measure", "With") - 10}>
        <Demo
          filename="measure.py"
          from={22}
          to={23}
          layout="stack"
          focus={[
            { lines: [22], at: at("w-measure", "With"), tone: "amber" },
            { lines: [23], at: at("w-measure", "From"), tone: "green" },
          ]}
          plays={[{ session: "measure", at: at("w-measure", "With") - 6 }]}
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
          at: at("a-carts", "carts"),
          left: "A row of carts",
          right: "The pool",
          body: "Take one, use it, bring it back",
          tone: "blue",
        },
        {
          at: at("a-new"),
          left: "A new cart for everyone",
          right: "A connection per question",
          body: "Nobody would do that",
          tone: "amber",
        },
        {
          at: at("a-lost"),
          left: "Not brought back",
          right: "A leak",
          body: "One day, the next customer waits",
          tone: "red",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const node = { w: 360, h: 180 } as const;
  const [session, pool, work, over] = [at("f-session"), at("f-pool"), at("f-work"), at("f-end")];
  return (
    <Diagram
      width={STAGE.width}
      height={620}
      nodes={[
        {
          ...node,
          id: "request",
          x: 0,
          y: 20,
          title: "Request",
          detail: "POST /papers",
          tone: "blue",
          at: at("f-request", "paper"),
        },
        {
          ...node,
          id: "api",
          x: 660,
          y: 20,
          title: "Endpoint",
          detail: "add_paper",
          tone: "blue",
          at: at("f-request", "FastAPI."),
        },
        {
          ...node,
          id: "session",
          x: 660,
          y: 400,
          title: "Session",
          detail: "only for this request",
          tone: "violet",
          at: session,
        },
        {
          ...node,
          id: "pool",
          x: 1320,
          y: 400,
          title: "Pool",
          detail: "5 connections",
          tone: "amber",
          at: pool,
        },
        {
          ...node,
          id: "db",
          x: 1320,
          y: 20,
          title: "PostgreSQL",
          detail: "papers",
          icon: "database",
          tone: "green",
          at: work - 10,
        },
      ]}
      edges={[
        {
          from: "request",
          to: "api",
          at: at("f-request", "FastAPI.") + 6,
          shift: -30,
          flow: [at("f-request", "FastAPI.") + 14, session],
        },
        {
          from: "session",
          to: "api",
          at: session + 10,
          exit: "top",
          enter: "bottom",
          tone: "violet",
          until: at("f-end", "closes,"),
        },
        {
          from: "session",
          to: "pool",
          at: pool + 8,
          shift: -30,
          label: "borrow",
          tone: "amber",
          flow: [pool + 16, work],
          until: at("f-end", "closes,") + 60,
        },
        {
          from: "pool",
          to: "db",
          at: work,
          exit: "top",
          enter: "bottom",
          tone: "green",
          flow: [work + 8, over],
        },
        {
          from: "api",
          to: "request",
          at: over + 6,
          exit: "left",
          enter: "right",
          shift: 30,
          label: "201",
          tone: "green",
          flow: [over + 10, over + 60],
        },
        {
          from: "session",
          to: "pool",
          at: at("f-end", "returns") - 6,
          shift: 30,
          label: "return",
          tone: "green",
          flow: [at("f-end", "returns"), end("f-end")],
        },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename={DATABASE}
      title="database.py"
      from={9}
      to={18}
      focus={[
        { lines: [9], at: at("k-engine", "Line"), tone: "blue" },
        { lines: [10], at: at("k-maker"), tone: "violet" },
        { lines: [13, 14, 15], at: at("k-dep"), tone: "green" },
        { lines: [18], at: at("k-short"), tone: "amber" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  const [out, add, flush, conflict] = [at("l-out"), at("l-add"), at("l-flush"), at("l-conflict")];
  const post = (focus: FocusStep[]) => (
    <Demo filename={ROUTER} title="routers/papers.py" from={17} to={25} focus={focus} />
  );
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename={ROUTER}
          title="routers/papers.py"
          from={12}
          to={14}
          focus={[{ lines: [14], at: at("l-list", "asks"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={out} until={add}>
        <Demo
          filename="src/research_assistant/schemas.py"
          title="schemas.py"
          from={4}
          to={12}
          focus={[{ lines: [10], at: at("l-out", "schema"), tone: "green" }]}
        />
      </Layer>
      <Layer at={add} until={flush}>
        {post([{ lines: [19], at: add + 4, tone: "blue" }])}
      </Layer>
      <Layer at={flush} until={conflict}>
        <Demo
          filename="src/research_assistant/repository.py"
          title="repository.py"
          from={7}
          to={13}
          focus={[
            { lines: [12], at: flush + 4, tone: "blue" },
            { lines: [13], at: at("l-flush", "flushes."), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={conflict}>
        {post([
          { lines: [22, 23], at: conflict + 4, tone: "amber" },
          { lines: [24, 25], at: at("l-commit"), tone: "green" },
        ])}
      </Layer>
    </>
  );
};

export const Run = () => {
  const { at } = useCues();
  const send = at("r-post", "Then");
  const psql = at("r-psql");
  return (
    <>
      <Layer at={4} until={send}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "migrate", at: 10 }] }]} />
      </Layer>
      <Layer at={send} until={at("r-restart")}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "post", at: send + 2 },
                { session: "post", step: 1, at: at("r-post", "second") - 30 },
                { session: "rows", at: psql - 20 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("r-restart")}>
        <Terminals
          panes={[
            {
              title: "Terminal, after the restart",
              plays: [{ session: "again", at: at("r-restart", "ask") }],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Tests = () => {
  const { at } = useCues();
  const [fixture, run] = [at("t-fixture"), at("t-run")];
  return (
    <>
      <Layer at={4} until={fixture}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "testdb", at: at("t-why", "second") - 20 }] }]}
        />
      </Layer>
      <Layer at={fixture} until={at("t-override", "sessions") - 14}>
        <Demo
          filename="tests/conftest.py"
          from={21}
          to={28}
          focus={[
            { lines: [23, 24], at: fixture + 4, tone: "blue" },
            { lines: [26], at: at("t-override"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={at("t-override", "sessions") - 14} until={run}>
        <Demo filename="tests/conftest.py" from={10} to={18} />
      </Layer>
      <Layer at={run}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "pytest", at: run - 6 }] }]} />
      </Layer>
    </>
  );
};

export const MistakeCommit = () => {
  const { at } = useCues();
  const test = at("m1-test");
  return (
    <>
      <Layer at={4} until={test}>
        <Demo
          filename="mistakes/papers.py"
          title="routers/papers.py"
          from={17}
          to={24}
          layout="stack"
          focus={[{ lines: [24], at: at("m1-code", "deletes"), tone: "red" }]}
          plays={[
            { session: "forgot", at: at("m1-code", "look") - 40 },
            { session: "forgot", step: 1, at: at("m1-gone") - 6 },
          ]}
        />
      </Layer>
      <Layer at={test}>
        <Demo
          filename="tests/test_papers.py"
          from={8}
          to={12}
          focus={[{ lines: [12], at: at("m1-test", "reads"), tone: "green" }]}
        />
      </Layer>
    </>
  );
};

export const MistakeLeak = () => {
  const { at } = useCues();
  const run = at("m2-wait") - 14;
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="mistakes/leak.py"
          title="leak.py"
          from={5}
          to={12}
          focus={[
            { lines: [10], at: at("m2-code", "opens"), tone: "red" },
            { lines: [6], at: at("m2-code", "two."), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Demo
          filename="mistakes/leak.py"
          title="leak.py"
          from={9}
          to={12}
          layout="stack"
          focus={[{ lines: [10], at: run + 6, tone: "red" }]}
          plays={[{ session: "leak", at: run + 4 }]}
          fix={{ at: at("m2-fix"), code: "with engine.connect() as connection:" }}
        />
      </Layer>
    </>
  );
};

export const MistakeShared = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="mistakes/shared.py"
      title="shared.py"
      from={6}
      to={14}
      layout="stack"
      focus={[
        { lines: [6], at: at("m3-code", "global"), tone: "red" },
        { lines: [14], at: at("m3-two"), tone: "amber" },
      ]}
      plays={[{ session: "shared", at: at("m3-two") - 20 }]}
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
              A new endpoint: <Mono>GET /ready</Mono>
            </>
          ),
        },
        {
          at: at("x-ask"),
          text: (
            <>
              It asks the database: <Mono>SELECT 1</Mono>
            </>
          ),
        },
        { at: at("x-fail"), text: "No answer from the database: 503" },
        {
          at: at("x-pause"),
          text: (
            <>
              Test it with <Mono>docker compose stop db</Mono>
            </>
          ),
        },
      ]}
      pauseAt={at("x-pause", "Pause")}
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
          filename="solution.py"
          title="routers/health.py"
          from={15}
          to={21}
          focus={[
            { lines: [18], at: at("z-code", "send"), tone: "blue" },
            { lines: [19, 20], at: at("z-code", "catch"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "ready", at: run + 2 },
                { session: "ready", step: 1, at: at("z-run", "Then") },
                { session: "ready", step: 2, at: at("z-run", "Ready") - 10 },
                { session: "ready", step: 3, at: at("z-run", "health") - 6 },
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
        { at: at("s-one"), text: "One engine with a pool. One session per request" },
        { at: at("s-two"), text: "Flush sends, commit keeps. Then say 201" },
        { at: at("s-three"), text: "Tests get their own, empty database" },
      ]}
      next="authentication and authorisation"
      nextAt={at("s-next", "Next")}
    />
  );
};
