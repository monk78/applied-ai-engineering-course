import { AbsoluteFill } from "remotion";
import {
  Browser,
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Mono,
  Recap,
  Reveal,
  Terminals,
  Walkthrough,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const W = STAGE.width;
const MAIN = "src/research_assistant/main.py";
const SECOND = "src/research_assistant/second.py";
const docs = (name: string) => `images/p02e02/docs-${name}.jpg`;

export const Intro = () => {
  const { at, end } = useCues();
  const web = at("intro-goal", "address");
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 2, episode 2" title="Your first FastAPI app" />
      <div style={{ position: "absolute", left: 120, top: 480 }}>
        <Diagram
          width={W}
          height={260}
          nodes={[
            {
              id: "you",
              x: 1180,
              y: 20,
              w: 500,
              h: 190,
              title: "The assistant",
              detail: "on one computer",
              at: 10,
              active: [[web, end("intro-goal")]],
            },
            {
              id: "colleague",
              x: 0,
              y: 20,
              w: 500,
              h: 190,
              title: "A colleague",
              detail: "has a browser",
              tone: "violet",
              at: at("intro-one", "colleague"),
            },
          ]}
          edges={[
            {
              from: "colleague",
              to: "you",
              label: "a web address",
              tone: "green",
              at: web,
              flow: [web, end("intro-goal")],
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
          at: at("c-api"),
          name: "API",
          example: '{"title": "Adam"}',
          meaning: "A door for programs, not for people",
          tone: "blue",
        },
        {
          at: at("c-fastapi"),
          name: "FastAPI",
          example: '@app.get("/papers")',
          meaning: "The framework: connects addresses with functions",
          tone: "green",
        },
        {
          at: at("c-uvicorn"),
          name: "Uvicorn",
          example: "http://127.0.0.1:8000",
          meaning: "The server: waits, reads and sends HTTP",
          tone: "violet",
        },
        {
          at: at("c-asgi"),
          name: "ASGI",
          example: "app(scope, receive, send)",
          meaning: "The plug between the two",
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
      filename="no_framework.py"
      from={4}
      layout="side"
      focus={[
        { lines: [11], at: at("w-without", "status"), tone: "amber" },
        { lines: [12], at: at("w-without", "headers"), tone: "amber" },
        { lines: [15], at: at("w-without", "bytes"), tone: "amber" },
        { lines: [7], at: at("w-more", "path"), tone: "red" },
      ]}
      plays={[{ session: "bare-ask", at: at("w-without", "works") - 30 }]}
    />
  );
};

export const Analogy = () => {
  const { at } = useCues();
  const rows: { beat: string; word: string; left: string; right: string; body: string; tone: Tone }[] = [
    {
      beat: "a-door",
      word: "Uvicorn",
      left: "Door and waiter",
      right: "Uvicorn",
      body: "Welcomes guests, carries slips and trays",
      tone: "violet",
    },
    {
      beat: "a-manager",
      word: "head",
      left: "Head of the kitchen",
      right: "FastAPI",
      body: "Reads the slip, gives it to the right cook",
      tone: "green",
    },
    {
      beat: "a-cook",
      word: "cook",
      left: "Cook",
      right: "Your function",
      body: "Makes the dish, and nothing else",
      tone: "blue",
    },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 30, paddingTop: 10 }}>
      {rows.map((row) => (
        <Reveal
          key={row.right}
          at={at(row.beat, row.word)}
          style={{
            display: "flex",
            alignItems: "center",
            height: 170,
            padding: "0 44px",
            borderRadius: 14,
            background: color.panel,
            border: `1.5px solid ${color.line}`,
            borderLeft: `6px solid ${toneColor[row.tone]}`,
            fontFamily: font.sans,
          }}
        >
          <div style={{ width: 620 }}>
            <div style={{ fontSize: 44, fontWeight: 600, color: color.text }}>{row.left}</div>
          </div>
          <div>
            <div style={{ fontSize: 40, color: toneColor[row.tone] }}>{row.right}</div>
            <div style={{ marginTop: 8, fontSize: 33, color: color.textSoft }}>{row.body}</div>
          </div>
        </Reveal>
      ))}
    </div>
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const [ask, server, route, call, back] = ["f-ask", "f-server", "f-route", "f-function", "f-back"].map(
    (beat) => at(beat),
  ) as [number, number, number, number, number];
  const middle = (back + end("f-back")) / 2;
  const node = { y: 120, w: 340, h: 200 };
  const edge = { exit: "right", enter: "left", shift: -46 } as const;
  const home = { exit: "left", enter: "right", shift: 46, tone: "green" } as const;
  return (
    <>
      <Diagram
        width={W}
        height={440}
        nodes={[
          {
            ...node,
            id: "client",
            x: 0,
            title: "Browser",
            detail: "GET /papers",
            at: ask,
            active: [
              [ask, server],
              [middle, end("f-back")],
            ],
          },
          {
            ...node,
            id: "uvicorn",
            x: 447,
            title: "Uvicorn",
            detail: "HTTP to Python",
            tone: "violet",
            at: server,
            active: [
              [server, route],
              [middle, end("f-back")],
            ],
          },
          {
            ...node,
            id: "fastapi",
            x: 893,
            title: "FastAPI",
            detail: "finds the function",
            tone: "green",
            at: route,
            active: [
              [route, call],
              [back, middle],
            ],
          },
          {
            ...node,
            id: "you",
            x: 1340,
            title: "list_papers()",
            detail: "your function",
            tone: "amber",
            at: at("f-route", "function"),
            active: [[call, back]],
          },
        ]}
        edges={[
          { from: "client", to: "uvicorn", ...edge, at: server - 20, flow: [server - 20, route] },
          {
            from: "uvicorn",
            to: "fastapi",
            ...edge,
            tone: "violet",
            label: "ASGI",
            at: at("f-server", "ASGI"),
            flow: [at("f-server", "ASGI"), call],
          },
          { from: "fastapi", to: "you", ...edge, tone: "green", at: call, flow: [call, back] },
          {
            from: "you",
            to: "fastapi",
            ...home,
            label: "list",
            at: at("f-function", "gets"),
            flow: [at("f-function", "gets"), middle],
          },
          { from: "fastapi", to: "uvicorn", ...home, label: "JSON", at: back, flow: [back, end("f-back")] },
          {
            from: "uvicorn",
            to: "client",
            ...home,
            label: "HTTP",
            at: middle,
            flow: [middle, end("f-back")],
          },
        ]}
      />
      <Reveal
        at={at("f-back", "only")}
        style={{ marginTop: 30, fontFamily: font.sans, fontSize: 40, color: color.amber }}
      >
        You only wrote the last box
      </Reveal>
    </>
  );
};

export const First = () => {
  const { at } = useCues();
  const run = at("i-run");
  const ask = at("i-ask");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename={MAIN}
          layout="stack"
          focus={[
            { lines: [3], at: at("i-code", "create"), tone: "violet" },
            { lines: [7, 8], at: at("i-code", "function"), tone: "blue" },
            { lines: [6], at: at("i-code", "above"), tone: "green" },
          ]}
          plays={[{ session: "add", at: at("i-add", "add") }]}
        />
      </Layer>
      <Layer at={run} until={ask}>
        <Terminals
          panes={[
            {
              title: "Terminal 1: the server",
              plays: [{ session: "dev", at: run, outputAt: at("i-run", "prints") }],
            },
          ]}
        />
      </Layer>
      <Layer at={ask}>
        <Terminals
          panes={[
            { title: "Terminal 2: the client", plays: [{ session: "ask", at: ask }] },
            {
              title: "Terminal 1: the server",
              at: at("i-ask", "server") - 10,
              plays: [{ session: "ask-log", at: at("i-ask", "server") }],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Reload = () => {
  const { at } = useCues();
  const log = at("r-log");
  const ask = at("r-ask");
  return (
    <>
      <Layer at={4} until={log}>
        <Demo
          filename={SECOND}
          title={MAIN}
          from={3}
          focus={[
            { lines: [5, 6, 7, 8], at: at("r-code", "list"), tone: "violet" },
            { lines: [16, 17, 18], at: at("r-code", "second"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={log} until={ask}>
        <Terminals
          panes={[{ title: "Terminal 1: the server", plays: [{ session: "reload", at: log + 10 }] }]}
        />
      </Layer>
      <Layer at={ask}>
        <Terminals panes={[{ title: "Terminal 2: the client", plays: [{ session: "papers", at: ask }] }]} />
      </Layer>
    </>
  );
};

export const Lines = () => (
  <Walkthrough
    filename={SECOND}
    title={MAIN}
    from={3}
    notes={[
      {
        beat: "l03",
        lines: [3],
        title: "The application",
        body: "Everything is connected to it.",
        tone: "violet",
      },
      {
        beat: "l11",
        lines: [11],
        title: "Method and path",
        body: (
          <>
            For <Mono>GET /</Mono>, call this.
          </>
        ),
        tone: "green",
      },
      { beat: "l12", lines: [12], title: "Your function", body: "The name appears in the docs." },
      { beat: "l16", lines: [16], title: "A second address", body: "One function for each.", tone: "green" },
      { beat: "l18", lines: [18], title: "Python data", body: "FastAPI makes it JSON.", tone: "amber" },
    ]}
  />
);

export const Terminal = () => {
  const { at } = useCues();
  const openapi = at("t-openapi");
  return (
    <>
      <Layer at={4} until={openapi}>
        <Browser
          height={650}
          pages={[
            { image: docs("list"), url: "http://127.0.0.1:8000/docs", at: 0 },
            { image: docs("open"), url: "http://127.0.0.1:8000/docs", at: at("t-try", "open") },
            { image: docs("answer"), url: "http://127.0.0.1:8000/docs", at: at("t-answer") },
          ]}
        />
      </Layer>
      <Layer at={openapi}>
        <Terminals
          panes={[{ title: "Terminal 2: the client", plays: [{ session: "openapi", at: openapi + 10 }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakePort = () => {
  const { at } = useCues();
  return (
    <Terminals panes={[{ title: "Terminal 2", plays: [{ session: "twice", at: at("m1-code", "start") }] }]} />
  );
};

export const Mistake500 = () => {
  const { at } = useCues();
  const log = at("m2-error", "reason");
  return (
    <>
      <Layer at={4} until={log}>
        <Demo
          filename="broken.py"
          from={6}
          layout="stack"
          focus={[{ lines: [8], at: at("m2-code", "divide"), tone: "red" }]}
          plays={[{ session: "broken-ask", at: at("m2-code", "divide") }]}
        />
      </Layer>
      <Layer at={log}>
        <Terminals
          panes={[
            { title: "Terminal 1: the server, last lines", plays: [{ session: "broken-log", at: log + 6 }] },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeNull = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="forgot.py"
      from={6}
      layout="stack"
      focus={[{ lines: [8], at: at("m3-code", "creates"), tone: "red" }]}
      plays={[{ session: "forgot-ask", at: at("m3-error") - 60 }]}
      fix={{ at: at("m3-error", "look"), label: "The missing line", code: "return papers" }}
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
              An address <Mono>/stats</Mono>
            </>
          ),
        },
        { at: at("e-second"), text: "The number of papers, and of all pages together" },
        {
          at: at("e-third"),
          text: (
            <>
              A description in three quotes. Find it in <Mono>/docs</Mono>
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
  return (
    <Demo
      filename="solution.py"
      from={11}
      layout="stack"
      focus={[
        { lines: [14, 15, 16, 17], at: at("z-code", "dictionary"), tone: "blue" },
        { lines: [16], at: at("z-code", "sum"), tone: "green" },
        { lines: [13], at: at("z-code", "description"), tone: "violet" },
        { lines: [], at: at("z-run") },
      ]}
      plays={[{ session: "solution", at: at("z-run") - 50 }]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "FastAPI"), text: "FastAPI connects addresses with functions" },
        { at: at("sum-2"), text: "Uvicorn speaks HTTP. ASGI is the plug" },
        { at: at("sum-3"), text: "You return Python data, the client gets JSON" },
        {
          at: at("sum-4"),
          text: (
            <>
              The documentation is at <Mono>/docs</Mono>
            </>
          ),
        },
      ]}
      nextAt={at("sum-next")}
      next="Path and query parameters"
    />
  );
};
