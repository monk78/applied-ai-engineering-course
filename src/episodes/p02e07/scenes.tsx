import { AbsoluteFill } from "remotion";
import {
  Cards,
  CodeBlock,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  FileTree,
  Layer,
  Mono,
  Recap,
  Reveal,
  Rows,
  Terminals,
  Walkthrough,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE } from "../../theme/tokens";

const MAIN = "src/research_assistant/main.py";
const PAPERS = "src/research_assistant/routers/papers.py";
const SERVICE = "src/research_assistant/services/library.py";
const SETTINGS = "src/research_assistant/settings.py";

export const Intro = () => {
  const { at, end } = useCues();
  const parts = ["endpoints", "rules", "settings", "errors"];
  const tidy = at("intro-goal", "place");
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 2, episode 7" title="Routers and application structure" />
      <div style={{ position: "absolute", left: 120, top: 440 }}>
        <Diagram
          width={STAGE.width}
          height={430}
          nodes={[
            {
              id: "main",
              x: 0,
              y: 100,
              w: 420,
              h: 220,
              title: "main.py",
              detail: "longer every week",
              tone: "red",
              at: 8,
              active: [[at("intro-one", "holds"), tidy]],
            },
            ...parts.map((part, i) => ({
              id: part,
              x: 760 + (i % 2) * 480,
              y: 40 + Math.floor(i / 2) * 200,
              w: 440,
              h: 150,
              title: part[0]!.toUpperCase() + part.slice(1),
              detail: ["routers/", "services/", "settings.py", "one place each"][i],
              tone: (["blue", "green", "amber", "violet"] as const)[i],
              at: tidy + i * 6,
              active: [[tidy + i * 6, end("intro-goal")]] as [number, number][],
            })),
          ]}
          edges={[]}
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
          at: at("c-router"),
          name: "Router",
          example: "routers/papers.py",
          meaning: "Endpoints that belong together",
          tone: "blue",
        },
        {
          at: at("c-service"),
          name: "Service",
          example: "services/library.py",
          meaning: "Knows the rules, not the web",
          tone: "green",
        },
        {
          at: at("c-settings"),
          name: "Settings",
          example: "settings.page_size",
          meaning: "Values that differ between computers",
          tone: "amber",
        },
        {
          at: at("c-env", "environment"),
          name: "Environment variable",
          example: "ASSISTANT_PAGE_SIZE=10",
          meaning: "Handed to a program when it starts",
          tone: "violet",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at, end } = useCues();
  const secret = at("w-secret");
  return (
    <>
      <Layer at={4} until={secret}>
        <Diagram
          width={STAGE.width}
          height={520}
          nodes={[
            {
              id: "web",
              x: 0,
              y: 30,
              w: 520,
              h: 180,
              title: "Web endpoint",
              detail: "adds one paper",
              at: at("w-reuse", "endpoint") - 60,
            },
            {
              id: "job",
              x: 0,
              y: 300,
              w: 520,
              h: 180,
              title: "Nightly job",
              detail: "imports a hundred papers",
              at: at("w-reuse", "job"),
            },
            {
              id: "r1",
              x: 900,
              y: 30,
              w: 620,
              h: 180,
              title: "Rule: no paper twice",
              detail: "compares titles",
              tone: "green",
              at: at("w-reuse", "rule"),
            },
            {
              id: "r2",
              x: 900,
              y: 300,
              w: 620,
              h: 180,
              title: "Rule: no paper twice",
              detail: "a copy, already different",
              tone: "red",
              at: at("w-reuse", "copies"),
              active: [[at("w-reuse", "different"), end("w-reuse")]],
            },
          ]}
          edges={[
            { from: "web", to: "r1", tone: "green", at: at("w-reuse", "endpoint") },
            { from: "job", to: "r2", tone: "red", at: at("w-reuse", "copies") },
          ]}
        />
      </Layer>
      <Layer at={secret}>
        <CodeBlock
          filename="main.py"
          code={'API_KEY = "sk-7f3a...9c21"'}
          fontSize={44}
          focus={[{ lines: [1], at: secret + 10, tone: "red" }]}
        />
        <div style={{ height: 40 }} />
        <Rows
          rowHeight={104}
          split={620}
          rows={[
            {
              at: at("w-secret", "repository"),
              left: "In your repository",
              right: "and in its whole history",
              tone: "red",
            },
            {
              at: at("w-secret", "laptop"),
              left: "On every laptop",
              right: "of everybody who has a copy",
              tone: "red",
            },
            { at: at("w-secret", "backup"), left: "In every backup", right: "forever", tone: "red" },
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
          at: at("a-waiter", "waiters"),
          left: "The waiters",
          right: "Routers",
          body: "Know tables and orders, but no recipes",
          tone: "blue",
        },
        {
          at: at("a-kitchen"),
          left: "The kitchen",
          right: "Services",
          body: "Knows the recipes, not where an order comes from",
          tone: "green",
        },
        {
          at: at("a-manager", "opening"),
          left: "The note at the door",
          right: "Settings",
          body: "Changes without a new kitchen",
          tone: "amber",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const [router, service, store, job] = ["f-router", "f-service", "f-store", "f-job"].map((beat) =>
    at(beat),
  ) as [number, number, number, number];
  const layer = { x: 620, w: 640, h: 150 };
  return (
    <Diagram
      width={STAGE.width}
      height={640}
      nodes={[
        { id: "client", x: 0, y: 20, w: 400, h: 150, title: "Request", detail: "GET /papers", at: router },
        {
          ...layer,
          id: "router",
          y: 20,
          title: "Router",
          detail: "paths, status codes, models",
          tone: "blue",
          at: router + 8,
          active: [[router + 8, service]],
        },
        {
          ...layer,
          id: "service",
          y: 240,
          title: "Service",
          detail: "rules, in plain Python",
          tone: "green",
          at: service,
          active: [
            [service, store],
            [job, end("f-job")],
          ],
        },
        {
          ...layer,
          id: "store",
          y: 460,
          title: "Storage",
          detail: "today a file, soon a database",
          tone: "amber",
          at: store,
          active: [[store, job]],
        },
        {
          id: "job",
          x: 0,
          y: 240,
          w: 400,
          h: 150,
          title: "Nightly job",
          detail: "no web server",
          tone: "violet",
          at: at("f-job", "nightly"),
          active: [[at("f-job", "nightly"), end("f-job")]],
        },
      ]}
      edges={[
        { from: "client", to: "router", at: router + 8, flow: [router + 8, service] },
        {
          from: "router",
          to: "service",
          exit: "bottom",
          enter: "top",
          tone: "green",
          at: service,
          flow: [service, store],
        },
        {
          from: "service",
          to: "store",
          exit: "bottom",
          enter: "top",
          tone: "amber",
          at: store,
          flow: [store, job],
        },
        {
          from: "job",
          to: "service",
          tone: "violet",
          at: at("f-job", "same"),
          flow: [at("f-job", "same"), end("f-job")],
        },
      ]}
    />
  );
};

export const Split = () => {
  const { at } = useCues();
  const [service, main, settings] = ["s-service", "s-main", "s-settings"].map((beat) => at(beat)) as [
    number,
    number,
    number,
  ];
  return (
    <>
      <Layer at={4} until={service}>
        <FileTree
          fontSize={33}
          noteX={800}
          items={[
            { depth: 0, name: "research_assistant/", at: 8 },
            { depth: 1, name: "main.py", note: "puts it together", at: at("s-tree", "Main") },
            { depth: 1, name: "routers/", note: "endpoints", at: at("s-tree", "Routers") },
            { depth: 2, name: "papers.py", at: at("s-tree", "Routers") + 6 },
            { depth: 2, name: "health.py", at: at("s-tree", "Routers") + 10 },
            { depth: 1, name: "services/", note: "rules", at: at("s-tree", "services") },
            { depth: 2, name: "library.py", at: at("s-tree", "services") + 6 },
            { depth: 1, name: "settings.py", at: at("s-tree", "Settings") },
            { depth: 1, name: "dependencies.py", at: at("s-tree", "dependencies") },
          ]}
        />
      </Layer>
      <Layer at={service} until={main}>
        <Demo
          filename={SERVICE}
          from={7}
          focus={[
            { lines: [7, 8], at: at("s-service", "own"), tone: "amber" },
            { lines: [22, 23], at: at("s-service", "called"), tone: "amber" },
            { lines: [], at: at("s-service", "single") },
          ]}
        />
      </Layer>
      <Layer at={main} until={settings}>
        <Demo
          filename={MAIN}
          focus={[
            { lines: [5], at: at("s-main", "create"), tone: "violet" },
            { lines: [6, 7], at: at("s-main", "include"), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={settings}>
        <Demo
          filename={SETTINGS}
          focus={[
            { lines: [5], at: at("s-settings", "Pydantic"), tone: "violet" },
            { lines: [8, 9, 10], at: at("s-settings", "field"), tone: "blue" },
            { lines: [6], at: at("s-settings", "prefix"), tone: "violet" },
            { lines: [10], at: at("s-secret", "key"), tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => (
  <Walkthrough
    filename={PAPERS}
    from={7}
    notes={[
      {
        beat: "l07",
        lines: [7],
        title: "The router",
        body: "Prefix and tag for all paths here.",
        tone: "violet",
      },
      {
        beat: "l10",
        lines: [10],
        title: "An empty path",
        body: (
          <>
            With the prefix: <Mono>/papers</Mono>
          </>
        ),
        tone: "blue",
      },
      { beat: "l11", lines: [11], title: "Dependencies", body: "Library and settings." },
      { beat: "l18", lines: [18], title: "Call the service", body: "The rule lives there.", tone: "green" },
      {
        beat: "l20",
        lines: [19, 20],
        title: "Translate",
        body: "A Python error becomes a 409.",
        tone: "amber",
      },
    ]}
  />
);

export const Terminal = () => {
  const { at } = useCues();
  const [env, override, api, job] = ["t-env", "t-override", "t-api", "t-job"].map((beat) => at(beat)) as [
    number,
    number,
    number,
    number,
  ];
  return (
    <>
      <Layer at={4} until={env}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "missing", at: 10 }] }]} />
      </Layer>
      <Layer at={env} until={override}>
        <CodeBlock filename=".env" code="ASSISTANT_API_KEY=not-a-real-key" fontSize={36} />
        <div style={{ height: 26 }} />
        <Terminals
          height={440}
          panes={[
            {
              title: "uv run python",
              plays: [
                { session: "settings", step: 0, at: at("t-env", "now") - 60 },
                { session: "settings", step: 1, at: at("t-env", "now") - 20 },
                { session: "settings", step: 3, at: at("t-env", "now") + 10 },
                { session: "settings", step: 4, at: at("t-env", "accident") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={override} until={api}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "override", at: override + 6 }] }]} />
      </Layer>
      <Layer at={api} until={job}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "list", at: api - 6 },
                { session: "health", at: at("t-api", "health") - 20 },
                { session: "add", at: at("t-api", "BERT") - 30 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={job}>
        <Demo
          filename="import_job.py"
          layout="stack"
          plays={[{ session: "job", at: at("t-job", "server") }]}
        />
      </Layer>
    </>
  );
};

export const MistakeGit = () => {
  const { at } = useCues();
  return (
    <Rows
      mono
      split={560}
      rows={[
        { at: at("m1-code", "ignore"), left: "Never committed", right: ".gitignore:  .env", tone: "red" },
        {
          at: at("m1-error", "example"),
          left: "Committed",
          right: "example.env:  ASSISTANT_API_KEY=your-key",
          tone: "green",
        },
        {
          at: at("m1-error", "pushed"),
          left: "Pushed by accident?",
          right: "New key. Disable the old one",
          tone: "amber",
        },
      ]}
    />
  );
};

export const MistakeTwice = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="twice.py"
      from={3}
      layout="stack"
      focus={[
        { lines: [3], at: at("m2-code", "prefix"), tone: "red" },
        { lines: [6], at: at("m2-code", "path"), tone: "red" },
      ]}
      plays={[
        { session: "twice", at: at("m2-error") - 50 },
        { session: "twice", step: 1, at: at("m2-error", "address") },
      ]}
      fix={{ at: at("m2-error", "documentation"), label: "Better", code: '@router.get("")' }}
    />
  );
};

export const MistakeForgot = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="forgotten.py"
      from={3}
      layout="stack"
      focus={[
        { lines: [3], at: at("m3-code", "new"), tone: "blue" },
        { lines: [11], at: at("m3-error", "included"), tone: "red" },
      ]}
      plays={[{ session: "forgotten", at: at("m3-code", "address") }]}
      fix={{ at: at("m3-error", "Include"), label: "The last step", code: "app.include_router(router)" }}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        {
          at: at("e-start", "Add"),
          text: (
            <>
              A new router: <Mono>/stats</Mono>
            </>
          ),
        },
        { at: at("e-second"), text: "How many papers, and how many recent ones" },
        {
          at: at("e-third"),
          text: (
            <>
              What is recent? A setting: <Mono>recent_since</Mono>
            </>
          ),
        },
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
          filename="solution_router.py"
          title="src/research_assistant/routers/stats.py"
          from={5}
          focus={[
            { lines: [5], at: at("z-code", "router"), tone: "violet" },
            { lines: [9], at: at("z-code", "library"), tone: "blue" },
            { lines: [13], at: at("z-code", "year"), tone: "amber" },
          ]}
          fix={{ at: at("z-code", "setting"), label: "In settings.py", code: "recent_since: int = 2015" }}
        />
      </Layer>
      <Layer at={run}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "solution", at: run },
                { session: "solution2", at: at("z-run", "again") + 30 },
              ],
            },
          ]}
        />
        <Reveal
          at={at("z-run", "again")}
          style={{ marginTop: 30, fontFamily: font.mono, fontSize: 36, color: color.green }}
        >
          ASSISTANT_RECENT_SINCE=2000
        </Reveal>
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "Routers"), text: "Routers speak HTTP. They translate, nothing more" },
        { at: at("sum-2"), text: "Services know the rules, not the web" },
        { at: at("sum-3"), text: "Settings come from the environment, checked at the start" },
        { at: at("sum-4"), text: "Secrets never go into the repository" },
      ]}
      nextAt={at("sum-next", "next")}
      next="The request lifecycle and middleware order"
    />
  );
};
