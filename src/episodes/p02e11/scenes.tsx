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
  Panel,
  Recap,
  Reveal,
  Rows,
  Terminals,
  Walkthrough,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const PAGE = "http://localhost:5173";
const shot = (name: string) => `images/p02e11/${name}.jpg`;
const page = (name: string, at: number) => ({ image: shot(name), url: PAGE, at });

/** The requests that the browser really sent, as its network tab shows them. */
const Network = ({
  rows,
}: {
  rows: { at: number; method: string; status: string; note: string; tone: Tone }[];
}) => (
  <Panel title="Developer tools (F12): network">
    <div style={{ padding: "18px 30px", fontFamily: font.mono, fontSize: 32, lineHeight: 1.75 }}>
      {rows.map(({ at, method, status, note, tone }, i) => (
        <Reveal key={i} at={at} y={8} style={{ display: "flex", color: color.text }}>
          <span style={{ width: 180 }}>{method}</span>
          <span style={{ width: 340 }}>/papers</span>
          <span style={{ width: 160, color: toneColor[tone] }}>{status}</span>
          <span style={{ color: color.textSoft, fontFamily: font.sans }}>{note}</span>
        </Reveal>
      ))}
    </div>
  </Panel>
);

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 2, episode 11" title="Connecting React to FastAPI" />
      <div style={{ position: "absolute", left: 120, top: 370, width: 1240 }}>
        <Browser
          height={500}
          pages={[
            page("good", at("intro-one")),
            page("added", at("intro-one", "adds")),
            page("invalid", at("intro-one", "tells")),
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
          at: at("c-component", "component."),
          name: "Component",
          example: "function App() { return <h1>My papers</h1>; }",
          meaning: "A function that returns a piece of the page",
          tone: "blue",
        },
        {
          at: at("c-state", "state."),
          name: "State",
          example: "state changes → React draws again",
          meaning: "What a component remembers",
          tone: "violet",
        },
        {
          at: at("c-fetch", "fetch"),
          name: "fetch",
          example: 'await fetch("http://localhost:8000/papers")',
          meaning: "The browser's own function for requests",
          tone: "green",
        },
      ]}
    />
  );
};

export const First = () => {
  const { at } = useCues();
  return (
    <>
      <Demo
        filename="mistakes/First.tsx"
        title="App.tsx"
        layout="stack"
        focus={[
          { lines: [6], at: at("v-code", "HTML"), tone: "blue" },
          { lines: [4], at: at("v-state"), tone: "violet" },
          { lines: [6], at: at("v-click"), tone: "green" },
        ]}
      />
      <Reveal at={at("v-state", "zero.")} style={{ marginTop: 26, width: 900 }}>
        <Browser
          height={205}
          pages={[
            page("count0", 0),
            page("count1", at("v-click", "new")),
            page("count3", at("v-click", "never")),
          ]}
        />
      </Reveal>
    </>
  );
};

export const Why = () => {
  const { at } = useCues();
  return (
    <>
      <Rows
        split={520}
        rows={[
          { at: at("w-old", "loading."), left: "Loading", right: "No papers yet", tone: "blue" },
          { at: at("w-old", "has", 1), left: "Data", right: "The list", tone: "green" },
          { at: at("w-old", "error."), left: "Error", right: "A message", tone: "red" },
          { at: at("w-old", "adding"), left: "Adding one", right: "The list, and one more", tone: "violet" },
        ]}
      />
    </>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      rows={[
        {
          at: at("a-board", "timetable,"),
          left: "The timetable",
          right: "State",
          body: "Somebody updates it",
          tone: "violet",
        },
        {
          at: at("a-board", "board", 2),
          left: "The board",
          right: "The page",
          body: "Nobody changes it by hand",
          tone: "blue",
        },
        {
          at: at("a-map", "rule"),
          left: "The rule between them",
          right: "The component",
          body: "How one becomes the other",
          tone: "green",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const [load, state, error] = [at("f-load"), at("f-state"), at("f-error")];
  const ask = at("f-load", "asks");
  const put = at("f-state", "put");
  const calls = at("f-state", "calls");
  const now = at("f-state", "Now");
  const message = at("f-error", "message");
  const line = { marginTop: 36, fontFamily: font.mono, fontSize: 36, position: "absolute" } as const;
  return (
    <>
      <Diagram
        width={STAGE.width}
        height={500}
        nodes={[
          {
            id: "page",
            x: 0,
            y: 0,
            w: 460,
            h: 190,
            title: "Page",
            detail: "Vite, port 5173",
            tone: "blue",
            at: at("f-dev", "page"),
            active: [
              [load, ask],
              [calls, error],
            ],
          },
          {
            id: "api",
            x: 1220,
            y: 0,
            w: 460,
            h: 190,
            title: "API",
            detail: "FastAPI, port 8000",
            tone: "green",
            at: at("f-dev", "FastAPI"),
          },
          {
            id: "state",
            x: 610,
            y: 300,
            w: 460,
            h: 190,
            title: "State",
            detail: "papers, error",
            tone: "violet",
            at: load,
            active: [[put, calls]],
          },
        ]}
        edges={[
          { from: "page", to: "api", label: "fetch", tone: "blue", at: ask, flow: [ask, state] },
          {
            from: "api",
            to: "state",
            exit: "bottom",
            enter: "right",
            label: "papers",
            tone: "green",
            at: state,
            flow: [state, error],
          },
          {
            from: "api",
            to: "state",
            exit: "bottom",
            enter: "right",
            shift: 60,

            tone: "red",
            at: error,
            flow: [error, end("f-error")],
          },
          {
            from: "state",
            to: "page",
            exit: "left",
            enter: "bottom",
            label: "draw again",
            tone: "violet",
            at: calls,
            flow: [calls, end("f-error")],
          },
        ]}
      />
      <Reveal at={load + 20} until={now} style={{ ...line, color: color.text }}>
        papers: undefined → Loading...
      </Reveal>
      <Reveal at={now + 8} until={message} style={{ ...line, color: color.green }}>
        papers: [Adam, BERT] → the list
      </Reveal>
      <Reveal at={message + 8} style={{ ...line, color: color.red }}>
        error: a text → the message
      </Reveal>
    </>
  );
};

export const Setup = () => {
  const { at } = useCues();
  const install = at("s-install");
  return (
    <>
      <Layer at={4} until={install}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "create", at: at("s-create", "command") - 10 }] }]}
        />
      </Layer>
      <Layer at={install}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "install", at: install + 4 },
                { session: "dev", at: at("s-install", "start") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Client = () => {
  const { at } = useCues();
  const calls = at("k-calls");
  return (
    <>
      <Layer at={4} until={calls}>
        <Walkthrough
          filename="web/src/api.ts"
          from={1}
          to={12}
          notes={[
            {
              beat: "k-type",
              lines: [1],
              title: "A paper",
              body: "Like our Pydantic model.",
              tone: "violet",
            },
            { beat: "k-read", lines: [5, 6], title: "Okay?", body: "Then give me the data.", tone: "green" },
            {
              beat: "k-invalid",
              lines: [7, 8, 9, 10],
              title: "422",
              body: "Take the message out of the list.",
              tone: "amber",
            },
            {
              beat: "k-other",
              lines: [11],
              title: "Anything else",
              body: "An error with its number.",
              tone: "red",
            },
          ]}
        />
      </Layer>
      <Layer at={calls}>
        <Demo
          filename="web/src/api.ts"
          from={14}
          focus={[
            { lines: [14, 15, 16], at: at("k-calls", "One"), tone: "blue" },
            { lines: [19, 20, 21, 22, 23], at: at("k-calls", "sends"), tone: "green" },
            { lines: [], at: at("k-calls", "rest") },
          ]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  const [save, view] = [at("l-save"), at("l-view")];
  const file = "web/src/App.tsx";
  return (
    <>
      <Layer at={4} until={save}>
        <Walkthrough
          filename={file}
          from={4}
          to={12}
          notes={[
            {
              beat: "l-state",
              lines: [5, 6],
              title: "Its memory",
              body: "The papers, and an error.",
              tone: "violet",
            },
            {
              beat: "l-effect",
              lines: [8, 9, 10, 11],
              title: "An effect",
              body: "Runs after the page is on the screen.",
              tone: "blue",
            },
            {
              beat: "l-once",
              lines: [12],
              title: "Only at the start",
              body: (
                <>
                  That's what <Mono>[]</Mono> means.
                </>
              ),
              tone: "amber",
            },
          ]}
        />
      </Layer>
      <Layer at={save} until={view}>
        <Walkthrough
          filename={file}
          from={14}
          to={22}
          notes={[
            {
              beat: "l-save",
              lines: [16, 17],
              title: "A new list",
              body: "All the old papers, and the new one.",
              tone: "green",
            },
            {
              beat: "l-catch",
              lines: [19, 20],
              title: "Refused",
              body: "The message goes into the state.",
              tone: "red",
            },
          ]}
        />
      </Layer>
      <Layer at={view}>
        <Demo
          filename={file}
          from={24}
          to={35}
          focus={[
            { lines: [27], at: at("l-view", "No"), tone: "blue" },
            { lines: [28], at: at("l-view", "Otherwise,"), tone: "green" },
            { lines: [29, 30, 31, 32], at: at("l-form"), tone: "violet" },
            { lines: [33], at: at("l-form", "error,"), tone: "red" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const tools = at("t-tools");
  return (
    <>
      <Layer at={4} until={tools}>
        <Browser
          height={630}
          pages={[
            page("loading", 4),
            page("list", at("t-load", "papers.")),
            page("typing", at("t-add", "type")),
            page("added", at("t-add", "button,")),
            page("invalid", at("t-invalid", "message")),
          ]}
        />
      </Layer>
      <Layer at={tools}>
        <Network
          rows={[
            { at: at("t-tools", "Two"), method: "GET", status: "200", note: "The effect", tone: "green" },
            {
              at: at("t-tools", "Two") + 6,
              method: "GET",
              status: "200",
              note: "Again, only while you develop",
              tone: "green",
            },
            {
              at: at("t-tools", "Then"),
              method: "POST",
              status: "201",
              note: "The new paper",
              tone: "green",
            },
            {
              at: at("t-tools", "refusal."),
              method: "POST",
              status: "422",
              note: "One letter is not enough",
              tone: "red",
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeOk = () => {
  const { at } = useCues();
  const seen = at("m1-error");
  return (
    <>
      <Layer at={4} until={seen}>
        <Demo
          filename="mistakes/api.ts"
          title="web/src/api.ts"
          from={5}
          to={7}
          focus={[{ lines: [6], at: at("m1-code", "check"), tone: "red" }]}
        />
      </Layer>
      <Layer at={seen}>
        <Browser height={480} pages={[page("naive", seen)]} />
        <Reveal
          at={at("m1-error", "Always")}
          style={{ marginTop: 30, fontFamily: font.mono, fontSize: 36, color: color.green }}
        >
          if (response.ok) return response.json();
        </Reveal>
      </Layer>
    </>
  );
};

export const MistakeLoop = () => {
  const { at } = useCues();
  return (
    <>
      <Demo
        filename="mistakes/Loop.tsx"
        title="web/src/App.tsx"
        from={8}
        to={12}
        layout="stack"
        focus={[{ lines: [12], at: at("m2-code", "forgets"), tone: "red" }]}
        fix={{ at: at("m2-error", "look"), label: "Better", code: "}, []);" }}
      />
      <Reveal
        at={at("m2-error", "three")}
        style={{ marginTop: 40, fontFamily: font.sans, fontSize: 48, color: color.red }}
      >
        466 requests in 3 seconds
      </Reveal>
    </>
  );
};

export const MistakePush = () => {
  const { at } = useCues();
  const seen = at("m3-code", "saved,");
  return (
    <>
      <Layer at={4} until={seen}>
        <Demo
          filename="mistakes/Push.tsx"
          title="web/src/App.tsx"
          from={14}
          to={22}
          focus={[{ lines: [17, 18], at: at("m3-code", "old"), tone: "red" }]}
        />
      </Layer>
      <Layer at={seen}>
        <Browser height={440} pages={[page("push", seen)]} />
        <Reveal
          at={at("m3-error", "Give")}
          style={{ marginTop: 34, fontFamily: font.mono, fontSize: 36, color: color.green }}
        >
          setPapers([...papers, paper])
        </Reveal>
      </Layer>
    </>
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-start", "Make"), text: "An empty list says: No papers yet" },
        { at: at("e-second"), text: "The server is off: a friendly message" },
        { at: at("e-second", "button"), text: "And a button to try again" },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const [view, run] = [at("z-view"), at("z-run")];
  return (
    <>
      <Layer at={4} until={view}>
        <Demo
          filename="solution.tsx"
          from={8}
          to={14}
          focus={[
            { lines: [8, 9, 10, 11, 12, 13], at: at("z-code", "function"), tone: "violet" },
            { lines: [14], at: at("z-code", "effect"), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={view} until={run}>
        <Demo
          filename="solution.tsx"
          from={31}
          to={40}
          focus={[
            { lines: [36, 37, 38, 39, 40], at: view, tone: "green" },
            { lines: [31], at: at("z-view", "empty"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Browser height={560} pages={[page("down", run), page("sol", at("z-run", "there"))]} />
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "component"), text: "A component is a function that returns a piece of the page" },
        { at: at("sum-2"), text: "Change the state, not the page" },
        { at: at("sum-3"), text: "Three situations: loading, data, error" },
        {
          at: at("sum-4"),
          text: (
            <>
              Always check <Mono>response.ok</Mono>
            </>
          ),
        },
      ]}
      nextAt={at("sum-next", "next,")}
      next="Testing an API"
    />
  );
};
