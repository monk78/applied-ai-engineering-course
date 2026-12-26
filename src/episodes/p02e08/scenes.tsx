import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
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
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const MAIN = "src/research_assistant/main.py";

/** Layers around an endpoint, with a request that travels in and an answer that travels out. */
const Onion = ({
  layers,
  center,
  arrows = [],
}: {
  layers: { name: string; at: number; tone: Tone }[];
  center: { name: string; at: number };
  arrows?: { from: number; to: number; at: number; tone: Tone; text: string }[];
}) => {
  const frame = useCurrentFrame();
  const W = STAGE.width;
  const step = 150;
  return (
    <div style={{ position: "relative", height: 640 }}>
      {layers.map((layer, i) => (
        <Reveal
          key={layer.name}
          at={layer.at}
          style={{
            position: "absolute",
            left: 200 + i * step,
            top: 20 + i * 86,
            width: W - 400 - i * step * 2,
            height: 590 - i * 172,
            borderRadius: 40,
            border: `3px solid ${toneColor[layer.tone]}`,
            background: color.panel,
            textAlign: "center",
            paddingTop: 16,
            fontFamily: font.sans,
            fontSize: 34,
            color: toneColor[layer.tone],
          }}
        >
          {layer.name}
        </Reveal>
      ))}
      <Reveal
        at={center.at}
        style={{
          position: "absolute",
          left: 200 + layers.length * step + 20,
          top: 30 + layers.length * 86,
          width: W - 440 - layers.length * step * 2,
          height: 570 - layers.length * 172,
          borderRadius: 28,
          background: color.panel,
          border: `3px solid ${color.text}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: font.sans,
          fontSize: 38,
          color: color.text,
        }}
      >
        {center.name}
      </Reveal>
      {arrows.map((arrow) => {
        const p = Math.min(1, Math.max(0, (frame - arrow.at) / 45));
        if (p <= 0) return null;
        const x = arrow.from + (arrow.to - arrow.from) * p;
        return (
          <div key={arrow.text} style={{ position: "absolute", left: 0, top: 296 }}>
            <div
              style={{
                position: "absolute",
                left: Math.min(arrow.from, x),
                width: Math.abs(x - arrow.from),
                height: 5,
                background: toneColor[arrow.tone],
              }}
            />
            <div
              style={{
                position: "absolute",
                left: x - 13,
                top: -11,
                width: 26,
                height: 26,
                borderRadius: 13,
                background: toneColor[arrow.tone],
                boxShadow: `0 0 24px ${toneColor[arrow.tone]}`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: arrow.from < W / 2 ? 0 : W - 190,
                top: 24,
                width: 190,
                fontFamily: font.sans,
                fontSize: 32,
                color: toneColor[arrow.tone],
                textAlign: arrow.from < W / 2 ? "left" : "right",
              }}
            >
              {arrow.text}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 2, episode 8" title="The request lifecycle and middleware order" />
      <div style={{ position: "absolute", left: 120, top: 460, width: STAGE.width }}>
        <Rows
          mono
          split={420}
          rows={[
            {
              at: at("intro-one", "ten"),
              left: "The log today",
              right: '"GET /papers HTTP/1.1" 200 OK',
              tone: "amber",
            },
            {
              at: at("intro-goal", "number"),
              left: "The log tonight",
              right: "53706792 /papers 200 103 ms",
              tone: "green",
            },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at, end } = useCues();
  return (
    <Chain
      end={end("c-lifecycle")}
      steps={[
        { at: at("c-middleware"), title: "Server", detail: "Uvicorn", until: at("c-middleware", "function") },
        {
          at: at("c-middleware", "function"),
          title: "Middleware",
          detail: "before and after",
          tone: "violet",
          until: at("c-middleware", "endpoints"),
          again: [at("c-both"), at("c-lifecycle")],
        },
        {
          at: at("c-middleware", "endpoints"),
          title: "Endpoint",
          detail: "your function",
          tone: "blue",
          until: at("c-both"),
        },
      ]}
      back={[
        { from: 2, at: at("c-middleware", "response") },
        { from: 1, at: at("c-middleware", "response") + 10 },
      ]}
    >
      <Reveal
        at={at("c-lifecycle", "request")}
        style={{ marginTop: 50, fontFamily: font.sans, fontSize: 40, color: color.amber }}
      >
        Request lifecycle: from the first byte in to the last byte out
      </Reveal>
    </Chain>
  );
};

export const Why = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("w-copy", "thirty"),
          left: "A stopwatch in every endpoint",
          right: "30 copies, and one that you forget",
          tone: "red",
        },
        {
          at: at("w-which", "Numbers"),
          left: "Numbers, times, logs, security",
          right: "Nothing to do with papers",
          tone: "amber",
        },
        { at: at("w-which", "around"), left: "Around all of them", right: "Middleware", tone: "green" },
      ]}
    />
  );
};

export const Analogy = () => {
  const { at } = useCues();
  const inwards = at("a-layers", "request");
  const back = at("a-back", "answer");
  return (
    <Onion
      layers={[
        { name: "Outer layer", at: at("a-layers", "layers"), tone: "violet" },
        { name: "Inner layer", at: at("a-layers", "layers") + 8, tone: "blue" },
      ]}
      center={{ name: "Endpoint", at: at("a-layers", "middle") }}
      arrows={[
        { from: 0, to: 520, at: inwards, tone: "green", text: "Request" },
        { from: STAGE.width - 520, to: STAGE.width, at: back, tone: "amber", text: "Answer" },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const names = ["f-in", "f-route", "f-deps", "f-endpoint", "f-out"] as const;
  const [enter, route, deps, endpoint, out] = names.map((beat) => at(beat)) as [
    number,
    number,
    number,
    number,
    number,
  ];
  const w = 290;
  const x = (i: number) => i * 347;
  return (
    <Diagram
      width={STAGE.width}
      height={630}
      nodes={[
        {
          id: "server",
          x: x(0),
          y: 30,
          w,
          h: 170,
          title: "Server",
          detail: "reads HTTP",
          at: enter,
          active: [[enter, at("f-in", "middleware")]],
        },
        {
          id: "mw",
          x: x(1),
          y: 30,
          w,
          h: 170,
          title: "Middleware",
          detail: "outside to inside",
          tone: "violet",
          at: at("f-in", "middleware"),
          active: [
            [at("f-in", "middleware"), route],
            [at("f-out", "back"), end("f-out")],
          ],
        },
        {
          id: "route",
          x: x(2),
          y: 30,
          w,
          h: 170,
          title: "Path",
          detail: "is there a match?",
          at: route,
          active: [[route, deps]],
        },
        {
          id: "deps",
          x: x(3),
          y: 30,
          w,
          h: 170,
          title: "Dependencies",
          detail: "and parameters",
          tone: "green",
          at: deps,
          active: [[deps, endpoint]],
        },
        {
          id: "end",
          x: x(4),
          y: 30,
          w,
          h: 170,
          title: "Endpoint",
          detail: "your function",
          tone: "blue",
          at: endpoint,
          active: [[endpoint, out]],
        },
        {
          id: "404",
          x: x(2),
          y: 280,
          w,
          h: 110,
          title: "404",
          tone: "red",
          at: at("f-route", "404,"),
          active: [[at("f-route", "404,"), deps]],
        },
        {
          id: "422",
          x: x(3),
          y: 280,
          w,
          h: 110,
          title: "422",
          tone: "red",
          at: at("f-deps", "422."),
          active: [[at("f-deps", "422."), endpoint]],
        },
        {
          id: "model",
          x: x(4),
          y: 280,
          w,
          h: 130,
          title: "Model or handler",
          detail: "result or error",
          tone: "amber",
          at: out,
          active: [[out, at("f-out", "back")]],
        },
        {
          id: "back",
          x: x(1),
          y: 480,
          w: x(4) + w - x(1),
          h: 120,
          title: "Back through the middleware, inside to outside",
          tone: "violet",
          at: at("f-out", "back"),
          active: [[at("f-out", "back"), end("f-out")]],
        },
      ]}
      edges={[
        {
          from: "server",
          to: "mw",
          tone: "violet",
          at: at("f-in", "middleware"),
          flow: [at("f-in", "middleware"), route],
        },
        { from: "mw", to: "route", at: route, flow: [route, deps] },
        { from: "route", to: "deps", tone: "green", at: deps, flow: [deps, endpoint] },
        { from: "deps", to: "end", tone: "blue", at: endpoint, flow: [endpoint, out] },
        { from: "route", to: "404", exit: "bottom", enter: "top", tone: "red", at: at("f-route", "404,") },
        { from: "deps", to: "422", exit: "bottom", enter: "top", tone: "red", at: at("f-deps", "422.") },
        {
          from: "end",
          to: "model",
          exit: "bottom",
          enter: "top",
          tone: "amber",
          at: out,
          flow: [out, end("f-out")],
        },
      ]}
    />
  );
};

export const First = () => {
  const { at } = useCues();
  const run = at("w1-run");
  const two = at("w1-two");
  const order = at("w1-order");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="first.py"
          from={6}
          to={11}
          focus={[
            { lines: [7], at: at("w1-code", "function"), tone: "violet" },
            { lines: [8], at: at("w1-code", "above"), tone: "blue" },
            { lines: [10], at: at("w1-code", "below"), tone: "amber" },
            { lines: [9], at: at("w1-next"), tone: "green" },
            { lines: [11], at: at("w1-next", "pass"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={run} until={two}>
        <Terminals
          panes={[
            { title: "Terminal 2: the client", plays: [{ session: "first", at: run }] },
            {
              title: "Terminal 1: the server",
              plays: [{ session: "first-log", at: at("w1-run", "Before") - 6 }],
            },
          ]}
        />
      </Layer>
      <Layer at={two} until={order}>
        <Demo
          filename="trace.py"
          from={8}
          to={21}
          focus={[
            { lines: [8, 9, 10, 11, 12, 13], at: at("w1-two", "first"), tone: "blue" },
            { lines: [16, 17, 18, 19, 20, 21], at: at("w1-two", "second"), tone: "violet" },
            { lines: [], at: at("w1-two", "Which") },
          ]}
        />
      </Layer>
      <Layer at={order}>
        <Terminals
          panes={[
            { title: "Terminal 2: the client", plays: [{ session: "trace", at: order - 30 }] },
            { title: "Terminal 1: the server", plays: [{ session: "trace-log", at: order + 16 }] },
          ]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  const inner = at("l12");
  return (
    <>
      <Layer at={4} until={inner}>
        <Walkthrough
          filename={MAIN}
          from={19}
          to={24}
          notes={[
            {
              beat: "l20",
              lines: [19, 20],
              title: "The outer one",
              body: "Added last, so it runs first.",
              tone: "violet",
            },
            {
              beat: "l22",
              lines: [21],
              title: "A random number",
              body: (
                <>
                  Kept in <Mono>request.state</Mono>
                </>
              ),
              tone: "green",
            },
            {
              beat: "l24",
              lines: [23],
              title: "Into a header",
              body: "The customer has it, too.",
              tone: "amber",
            },
          ]}
        />
      </Layer>
      <Layer at={inner}>
        <Walkthrough
          filename={MAIN}
          from={9}
          to={16}
          notes={[
            {
              beat: "l12",
              lines: [11, 12],
              title: "The inner one",
              body: "Takes the number, starts the watch.",
            },
            {
              beat: "l14",
              lines: [13],
              title: "All the rest",
              body: "The endpoint works here.",
              tone: "violet",
            },
            {
              beat: "l16",
              lines: [15],
              title: "One line",
              body: "Number, path, status, time.",
              tone: "amber",
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const log = at("t-log");
  const error = at("t-error");
  return (
    <>
      <Layer at={4} until={log}>
        <Terminals panes={[{ title: "Terminal 2: the client", plays: [{ session: "main", at: 10 }] }]} />
      </Layer>
      <Layer at={log} until={error}>
        <Terminals
          panes={[
            { title: "Terminal 1: the server", plays: [{ session: "main-log", at: log + 6 }] },
            {
              title: "Terminal 2: the client",
              at: at("t-nowhere") - 10,
              plays: [{ session: "main2", at: at("t-nowhere") }],
            },
          ]}
        />
      </Layer>
      <Layer at={error}>
        <Terminals
          panes={[
            { title: "Terminal 2: the client", plays: [{ session: "trace404", at: error }] },
            {
              title: "Terminal 1: the server",
              plays: [{ session: "trace404-log", at: at("t-error", "travels") }],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeReturn = () => {
  const { at } = useCues();
  const log = at("m1-error", "worked") - 12;
  return (
    <>
      <Layer at={4} until={log}>
        <Demo
          filename="no_return.py"
          from={6}
          to={9}
          layout="stack"
          focus={[{ lines: [9], at: at("m1-code", "nothing"), tone: "red" }]}
          plays={[{ session: "noreturn", at: at("m1-code", "nothing") - 40 }]}
        />
      </Layer>
      <Layer at={log}>
        <Terminals
          panes={[{ title: "Terminal 1: the server", plays: [{ session: "noreturn-log", at: log + 8 }] }]}
        />
        <Reveal
          at={at("m1-error", "Always")}
          style={{ marginTop: 40, fontFamily: font.mono, fontSize: 40, color: color.green }}
        >
          return response
        </Reveal>
      </Layer>
    </>
  );
};

export const MistakeOrder = () => {
  const { at } = useCues();
  const log = at("m2-error");
  return (
    <>
      <Layer at={4} until={log}>
        <Demo
          filename="wrong_order.py"
          from={9}
          to={24}
          focus={[
            { lines: [17, 18], at: at("m2-code", "stopwatch"), tone: "amber" },
            { lines: [19], at: at("m2-code", "asks"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={log}>
        <Terminals
          panes={[
            { title: "Terminal 2: the client", plays: [{ session: "wrong", at: log - 30 }] },
            {
              title: "Terminal 1: the server",
              plays: [{ session: "wrong-log", at: at("m2-error", "State") - 6 }],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeRaise = () => {
  const { at } = useCues();
  const fix = at("m3-error", "return");
  return (
    <>
      <Layer at={4} until={fix}>
        <Demo
          filename="raise_here.py"
          from={6}
          to={10}
          layout="stack"
          focus={[{ lines: [9], at: at("m3-code", "raises"), tone: "red" }]}
          plays={[{ session: "raise", at: at("m3-error") - 40 }]}
        />
      </Layer>
      <Layer at={fix}>
        <Demo
          filename="return_here.py"
          from={7}
          to={11}
          layout="stack"
          focus={[{ lines: [10], at: fix, tone: "green" }]}
          plays={[{ session: "return", at: fix }]}
        />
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
          at: at("e-start", "maintenance"),
          text: (
            <>
              If the file <Mono>maintenance</Mono> exists: <Mono>503</Mono>
            </>
          ),
        },
        {
          at: at("e-second"),
          text: (
            <>
              <Mono>/health</Mono> must still work
            </>
          ),
        },
        { at: at("e-third"), text: "Don't call the endpoint at all" },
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
          from={9}
          to={17}
          focus={[
            { lines: [11], at: at("z-code", "exists"), tone: "blue" },
            { lines: [12, 13, 14, 15, 16], at: at("z-code", "return"), tone: "amber" },
            { lines: [17], at: at("z-code", "never"), tone: "violet" },
            { lines: [15], at: at("z-code", "header"), tone: "green" },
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
                { session: "solution", step: 1, at: run },
                { session: "solution", step: 2, at: at("z-run", "health") - 10 },
                { session: "solution", step: 3, at: at("z-run", "remove") - 10 },
                { session: "solution", step: 4, at: at("z-run", "everything") - 10 },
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
        {
          at: at("sum-1", "middleware"),
          text: (
            <>
              Before, <Mono>call_next</Mono>, after: for every request
            </>
          ),
        },
        { at: at("sum-2"), text: "Added last: on the outside, and first to run" },
        { at: at("sum-3"), text: "On the way back, the order is reversed" },
        { at: at("sum-4"), text: "In a middleware, return errors as responses" },
      ]}
      nextAt={at("sum-next", "next")}
      next="Async endpoints and background work"
    />
  );
};
