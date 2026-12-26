import { AbsoluteFill } from "remotion";
import {
  Cards,
  Chain,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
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

export const Intro = () => {
  const { at, end } = useCues();
  const turn = at("intro-goal", "FastAPI");
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 2, episode 6" title="Dependency injection" />
      <div style={{ position: "absolute", left: 120, top: 440 }}>
        <Diagram
          width={STAGE.width}
          height={430}
          nodes={[
            { id: "a", x: 0, y: 20, w: 460, h: 150, title: "list_papers()", at: 10 },
            { id: "b", x: 0, y: 240, w: 460, h: 150, title: "count_papers()", at: 14 },
            {
              id: "lib",
              x: 1220,
              y: 130,
              w: 460,
              h: 150,
              title: "The library",
              detail: "one global list",
              tone: "amber",
              at: at("intro-one", "global"),
            },
            {
              id: "f",
              x: 660,
              y: 130,
              w: 340,
              h: 150,
              title: "FastAPI",
              detail: "brings it",
              tone: "green",
              at: turn,
              active: [[turn, end("intro-goal")]],
            },
          ]}
          edges={[
            {
              exit: "left",
              enter: "right",
              from: "lib",
              to: "f",
              tone: "green",
              at: turn,
              flow: [turn, end("intro-goal")],
            },
            {
              exit: "left",
              enter: "right",
              from: "f",
              to: "a",
              tone: "green",
              at: turn + 8,
              flow: [turn, end("intro-goal")],
            },
            {
              exit: "left",
              enter: "right",
              from: "f",
              to: "b",
              tone: "green",
              at: turn + 8,
              flow: [turn, end("intro-goal")],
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
          at: at("c-dep", "dependency"),
          name: "Dependency",
          example: "library: Library",
          meaning: "Anything that a function needs to do its job",
          tone: "blue",
        },
        {
          at: at("c-inject"),
          name: "Injection",
          example: "list_papers(library)",
          meaning: "It comes from outside, as a parameter",
          tone: "violet",
        },
        {
          at: at("c-depends"),
          name: "Depends",
          example: "Depends(get_library)",
          meaning: "Call this function first, and give me the result",
          tone: "green",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  const test = at("w-test");
  const later = at("w-later");
  return (
    <>
      <Layer at={4} until={later}>
        <Demo
          filename="grab.py"
          from={3}
          focus={[
            { lines: [5], at: at("w-global", "global"), tone: "amber" },
            { lines: [11, 16], at: at("w-global", "both"), tone: "amber" },
            { lines: [10, 15], at: at("w-test", "accept"), tone: "red" },
            { lines: [5], at: Math.max(test, at("w-test", "file")), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={later}>
        <Rows
          split={560}
          rows={[
            {
              at: at("w-later", "connection"),
              left: "Before the request",
              right: "Open a connection",
              tone: "blue",
            },
            {
              at: at("w-later", "closed"),
              left: "After the request",
              right: "Close it again",
              tone: "green",
            },
            { at: at("w-later", "fails"), left: "Even after an error", right: "Close it again", tone: "red" },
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
          at: at("a-ask", "scalpel"),
          left: '"Scalpel!"',
          right: "The parameter",
          body: "Say what you need, and don't fetch it",
          tone: "blue",
        },
        {
          at: at("a-who", "training"),
          left: "A plastic one, for training",
          right: "The test",
          body: "The same surgeon, another tool",
          tone: "violet",
        },
        {
          at: at("a-after", "counts"),
          left: "Somebody puts it away",
          right: "The clean-up",
          body: "Even if it didn't go well",
          tone: "green",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  return (
    <Chain
      end={at("f-chain")}
      steps={[
        { at: at("f-request"), title: "Request", detail: "GET /papers", until: at("f-request", "looks") },
        { at: at("f-request", "looks"), title: "FastAPI", detail: "what does it need?", tone: "violet" },
        {
          at: at("f-provide", "calls"),
          title: "get_library()",
          detail: "knows where to find it",
          tone: "green",
        },
        { at: at("f-call"), title: "list_papers()", detail: "gets the library", tone: "blue" },
      ]}
      branch={{
        from: 2,
        at: at("f-chain", "own"),
        title: "get_settings()",
        detail: "a dependency of its own",
        tone: "amber",
      }}
    >
      <Reveal
        at={Math.min(at("f-chain", "once"), end("f-chain"))}
        style={{ marginTop: -150, fontFamily: font.sans, fontSize: 38, color: color.amber }}
      >
        Each one only once per request
      </Reveal>
    </Chain>
  );
};

export const First = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="simple.py"
      from={7}
      layout="stack"
      focus={[
        { lines: [10, 11], at: at("p-code", "library"), tone: "blue" },
        { lines: [15], at: at("p-depends", "annotated"), tone: "green" },
        { lines: [16], at: at("p-run"), tone: "blue" },
        { lines: [11], at: at("p-run", "problem"), tone: "red" },
      ]}
      plays={[{ session: "simple", at: at("p-run") - 20 }]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  const second = at("l22");
  return (
    <>
      <Layer at={4} until={second}>
        <Walkthrough
          filename={MAIN}
          from={9}
          to={17}
          notes={[
            {
              beat: "l10",
              lines: [9, 10],
              title: "The lifespan",
              body: "Surrounds the life of the app.",
              tone: "violet",
            },
            {
              beat: "l12",
              lines: [11, 12],
              title: "At the start",
              body: "Once, before the first request.",
              tone: "green",
            },
            { beat: "l14", lines: [13], title: "Running", body: "The requests arrive here." },
            { beat: "l15", lines: [14], title: "At the end", body: "Close things here.", tone: "amber" },
            {
              beat: "l18",
              lines: [17],
              title: "Hand it over",
              body: "The app knows its lifespan.",
              tone: "violet",
            },
          ]}
        />
      </Layer>
      <Layer at={second}>
        <Walkthrough
          filename={MAIN}
          from={20}
          to={29}
          notes={[
            { beat: "l22", lines: [20, 21], title: "Take it", body: "It is already open.", tone: "green" },
            { beat: "l25", lines: [24], title: "A short name", body: "For long types." },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const use = at("t-use");
  const yields = at("t-yield");
  const order = at("t-order");
  const swap = at("t-swap");
  return (
    <>
      <Layer at={4} until={use}>
        <Terminals panes={[{ title: "Terminal 1: the server", plays: [{ session: "start", at: 10 }] }]} />
      </Layer>
      <Layer at={use} until={yields}>
        <Terminals
          panes={[
            {
              title: "Terminal 2: the client",
              plays: [
                { session: "use", at: use - 20 },
                { session: "use", step: 1, at: use + 30 },
              ],
            },
            { title: "Terminal 1: the server", plays: [{ session: "close-log", at: at("t-use", "stop") }] },
          ]}
        />
      </Layer>
      <Layer at={yields} until={order}>
        <Demo
          filename="visit.py"
          from={8}
          focus={[
            { lines: [9], at: at("t-yield", "opens"), tone: "blue" },
            { lines: [12], at: at("t-yield", "gives"), tone: "violet" },
            { lines: [14], at: at("t-yield", "closes"), tone: "green" },
            { lines: [13], at: at("t-yield", "finally"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={order} until={swap}>
        <Terminals
          panes={[
            { title: "Terminal 2: the client", plays: [{ session: "visit", at: order + 4 }] },
            {
              title: "Terminal 1: the server",
              plays: [{ session: "visit-log", at: at("t-order", "Opened") - 6 }],
            },
          ]}
        />
      </Layer>
      <Layer at={swap}>
        <Demo
          filename="swap.py"
          layout="stack"
          focus={[{ lines: [4], at: at("t-swap", "replace"), tone: "green" }]}
          plays={[{ session: "swap", at: at("t-swap", "endpoints") }]}
        />
      </Layer>
    </>
  );
};

export const MistakeCall = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="called.py"
      from={10}
      layout="stack"
      focus={[{ lines: [15], at: at("m1-code", "brackets"), tone: "red" }]}
      plays={[{ session: "called", at: at("m1-error") - 40 }]}
      fix={{ at: at("m1-error", "Give"), label: "Without brackets", code: "Depends(get_library)" }}
    />
  );
};

export const MistakeSlow = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="slow.py"
      from={9}
      layout="stack"
      focus={[{ lines: [10], at: at("m2-code", "loads"), tone: "red" }]}
      plays={[
        { session: "slow", at: at("m2-error") - 50 },
        { session: "slow", step: 1, at: at("m2-error", "again") - 40 },
      ]}
    />
  );
};

export const MistakeLeak = () => {
  const { at } = useCues();
  const log = at("m3-error");
  const fix = at("m3-error", "always");
  return (
    <>
      <Layer at={4} until={log}>
        <Demo
          filename="leak.py"
          from={8}
          focus={[
            { lines: [10, 11], at: at("m3-code", "yield"), tone: "amber" },
            { lines: [16], at: at("m3-code", "crashes"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={log}>
        <Terminals
          panes={[
            { title: "Terminal 2: the client", plays: [{ session: "leak", at: log - 30 }] },
            { title: "Terminal 1: the server", plays: [{ session: "leak-log", at: log + 14 }] },
          ]}
        />
        <Reveal at={fix} style={{ marginTop: 30, fontFamily: font.sans, fontSize: 38, color: color.green }}>
          The yield goes into try, and the clean-up into finally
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
        {
          at: at("e-start", "Two"),
          text: (
            <>
              <Mono>/papers/2</Mono> and <Mono>/papers/2/title</Mono>
            </>
          ),
        },
        {
          at: at("e-second"),
          text: (
            <>
              One dependency: finds the paper, or answers <Mono>404</Mono>
            </>
          ),
        },
        { at: at("e-third"), text: "It needs the library, so it has a dependency, too" },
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
          filename="solution.py"
          from={8}
          focus={[
            { lines: [8], at: at("z-code", "parameters"), tone: "blue" },
            { lines: [11], at: at("z-code", "library"), tone: "amber" },
            { lines: [19, 20, 24, 25], at: at("z-short", "endpoints"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "solution", at: run - 30 },
                { session: "solution", step: 1, at: run + 40 },
                { session: "solution", step: 2, at: at("z-run", "404,") - 10 },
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
        { at: at("sum-1", "function"), text: "A function says what it needs, and FastAPI brings it" },
        {
          at: at("sum-2"),
          text: (
            <>
              Once for the whole app: <Mono>lifespan</Mono>
            </>
          ),
        },
        {
          at: at("sum-3"),
          text: (
            <>
              Once per request: <Mono>yield</Mono> and <Mono>finally</Mono>
            </>
          ),
        },
        { at: at("sum-4"), text: "In a test, you can replace any of them" },
      ]}
      nextAt={at("sum-next", "next")}
      next="Routers and application structure"
    />
  );
};
