import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  Browser as BrowserWindow,
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Panel,
  Phrases,
  Recap,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

import TOKENS from "./tokens.json";

const PAGE = "localhost:8000";
const LAST = TOKENS.at(-1)![1] as number;

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 4, episode 5" title="Streaming responses" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-hook", "empty"), left: "App one", right: "Seven seconds of nothing", tone: "red" },
            { at: at("i-hook", "reading"), left: "App two", right: "You read right away", tone: "green" },
            {
              at: at("i-plan", "streaming,"),
              left: "Streaming",
              right: "From the model to the browser",
              tone: "blue",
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
          at: at("c-stream"),
          name: "Streaming",
          example: "piece by piece",
          meaning: "Send what's ready",
          tone: "blue",
        },
        {
          at: at("c-chunk", "chunks."),
          name: "Chunk",
          example: 'delta.content = " token"',
          meaning: "A small message from the model",
          tone: "violet",
        },
        {
          at: at("c-sse", "server-sent"),
          name: "Server-sent events",
          example: "text/event-stream",
          meaning: "One response that stays open",
          tone: "amber",
        },
        {
          at: at("c-event"),
          name: "Event",
          example: 'event: token, data: "A"',
          meaning: "A name, some data, an empty line",
          tone: "green",
        },
      ]}
    />
  );
};

const Answer = ({
  title,
  text,
  tone,
  waiting,
}: {
  title: string;
  text: string;
  tone: Tone;
  waiting?: boolean;
}) => (
  <Panel title={title} style={{ width: 820, height: 480 }}>
    <div style={{ padding: 36, fontFamily: font.sans, fontSize: 36, lineHeight: 1.5, color: color.text }}>
      {text}
      {waiting && <span style={{ color: toneColor[tone] }}>waiting …</span>}
    </div>
  </Panel>
);

/** Both sides show the same recorded answer. Every token appears when it really arrived. */
export const Race = () => {
  const { at } = useCues();
  const frame = useCurrentFrame();
  const go = at("w-go", "Go.");
  const time = (frame - go) / 30;
  const seen = TOKENS.filter((token) => (token[1] as number) <= time)
    .map((token) => token[0])
    .join("");
  const done = time >= LAST;
  const clock = Math.min(LAST, Math.max(0, time));
  return (
    <div>
      <div style={{ display: "flex", gap: 40 }}>
        <Answer title="Wait for everything" tone="red" text={done ? seen : ""} waiting={time > 0 && !done} />
        <Answer title="Streaming" tone="green" text={seen} />
      </div>
      <div
        style={{ marginTop: 36, fontFamily: font.mono, fontSize: 48, color: done ? color.green : color.blue }}
      >
        {clock.toFixed(1)} s
      </div>
    </div>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      rows={[
        {
          at: at("a-report", "report,"),
          left: "The report, after the match",
          right: "One complete answer",
          body: "But you have to wait for it",
          tone: "red",
        },
        {
          at: at("a-ticker", "ticker."),
          left: "The live ticker",
          right: "One event after another",
          tone: "green",
        },
        { at: at("a-open"), left: "The page stays open", right: "The response stays open", tone: "blue" },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const [ask, model, chunk, event, page, done] = [
    at("r-ask"),
    at("r-model"),
    at("r-chunk"),
    at("r-event"),
    at("r-page"),
    at("r-done"),
  ];
  const node = { w: 420, h: 200, y: 200 } as const;
  return (
    <Diagram
      width={STAGE.width}
      height={620}
      nodes={[
        {
          ...node,
          id: "browser",
          x: 0,
          title: "Browser",
          detail: "EventSource",
          icon: "person",
          tone: "blue",
          at: ask,
          active: [[page, done]],
        },
        {
          ...node,
          id: "api",
          x: 630,
          title: "FastAPI",
          detail: "yield, yield, yield",
          icon: "gear",
          tone: "violet",
          at: at("r-ask", "FastAPI."),
          active: [[event, page]],
        },
        {
          ...node,
          id: "model",
          x: 1260,
          title: "Model",
          detail: "token by token",
          icon: "chip",
          tone: "amber",
          at: model,
          active: [[chunk, event]],
        },
      ]}
      edges={[
        {
          from: "browser",
          to: "api",
          at: at("r-ask", "FastAPI."),
          shift: -50,
          label: "GET /ask",
          flow: [at("r-ask", "FastAPI.") + 8, model],
        },
        {
          from: "api",
          to: "model",
          at: model + 6,
          shift: -50,
          label: "stream=True",
          flow: [model + 10, chunk],
        },
        {
          from: "model",
          to: "api",
          exit: "left",
          enter: "right",
          shift: 50,
          at: chunk + 6,
          label: "chunks",
          tone: "amber",
          flow: [chunk + 8, done],
        },
        {
          from: "api",
          to: "browser",
          exit: "left",
          enter: "right",
          shift: 50,
          at: event + 6,
          label: "events",
          tone: "green",
          flow: [event + 8, end("r-done")],
        },
      ]}
    />
  );
};

export const CodeChunks = () => {
  const { at } = useCues();
  const out = at("k-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="compare.py"
          from={8}
          to={21}
          focus={[
            { lines: [11], at: at("k-client", "async"), tone: "blue" },
            { lines: [14], at: at("k-stream"), tone: "violet" },
            { lines: [16, 17], at: at("k-loop"), tone: "amber" },
            { lines: [19], at: at("k-print"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "compare", at: out - 24 }] }]} />
      </Layer>
    </>
  );
};

export const CodeApi = () => {
  const { at } = useCues();
  const loop = at("f-yield", "yield.");
  return (
    <>
      <Layer at={4} until={loop}>
        <Demo
          filename="main.py"
          from={22}
          to={32}
          focus={[{ lines: [22], at: at("f-class", "class"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={loop}>
        <Demo
          filename="main.py"
          from={33}
          to={38}
          focus={[
            { lines: [35], at: loop, tone: "violet" },
            { lines: [33, 34, 35], at: at("f-token"), tone: "violet" },
            { lines: [36], at: at("f-done"), tone: "green" },
            { lines: [37, 38], at: at("f-error"), tone: "red" },
          ]}
        />
      </Layer>
    </>
  );
};

export const LinesPage = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="index.html"
      from={26}
      to={35}
      focus={[
        { lines: [27], at: at("p-source", "Event"), tone: "blue" },
        { lines: [28, 29, 30], at: at("p-token"), tone: "violet" },
        { lines: [31], at: at("p-done"), tone: "green" },
      ]}
    />
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const last = at("t-end");
  return (
    <>
      <Layer at={4} until={last}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "curl", at: at("t-curl", "curl.") - 30 }] }]}
        />
      </Layer>
      <Layer at={last}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "end", at: last - 40 }] }]} />
      </Layer>
    </>
  );
};

export const Browser = () => {
  const { at } = useCues();
  const grow = at("b-grow");
  const shot = (name: string) => `images/p04e05/${name}.png`;
  return (
    <BrowserWindow
      height={676}
      pages={[
        { image: shot("empty"), url: PAGE, at: 0 },
        { image: shot("typed"), url: PAGE, at: at("b-ask", "what") },
        ...Array.from({ length: 14 }, (_, i) => ({ image: shot(`a${i}`), url: PAGE, at: grow + i * 15 })),
        { image: shot("full"), url: PAGE, at: grow + 15 * 15 },
      ]}
    />
  );
};

export const MistakeError = () => {
  const { at } = useCues();
  const event = at("x-event");
  return (
    <>
      <Layer at={4} until={event}>
        <Terminals
          panes={[
            {
              title: "Without error handling",
              plays: [{ session: "broken", at: at("x-status", "without") - 20 }],
            },
          ]}
        />
      </Layer>
      <Layer at={event}>
        <Terminals
          height={330}
          panes={[{ title: "With an event for errors", plays: [{ session: "handled", at: event - 20 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 390 }}>
          <Phrases
            lines={[{ at: at("x-event", "page"), text: "Now the page can say what happened", tone: "green" }]}
          />
        </div>
      </Layer>
    </>
  );
};

export const MistakeAgain = () => {
  const { at } = useCues();
  const log = at("y-log");
  return (
    <>
      <Layer at={4} until={log}>
        <Demo
          filename="index.html"
          from={26}
          to={35}
          focus={[{ lines: [31], at: at("y-line", "removed"), tone: "red" }]}
        />
      </Layer>
      <Layer at={log}>
        <Terminals
          height={400}
          panes={[{ title: "Log of the server", plays: [{ session: "again", at: log + 4 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 430 }}>
          <Phrases
            lines={[
              { at: at("y-log", "One"), text: "One question, many answers", tone: "red" },
              { at: at("y-cost", "pay"), text: "And you pay for each of them", tone: "amber" },
            ]}
          />
        </div>
      </Layer>
    </>
  );
};

export const MistakeForm = () => {
  const { at } = useCues();
  return (
    <Rows
      split={560}
      rows={[
        { at: at("z-form", "Half"), left: "Half a form", right: "Of no use to anyone", tone: "red" },
        { at: at("z-rule", "people"), left: "People read it", right: "Stream it", tone: "green" },
        { at: at("z-rule", "code"), left: "Code reads it", right: "Wait for all of it", tone: "blue" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "Send"), text: "One more event before done: usage, with the output tokens" },
        { at: at("e-hint"), text: 'Ask for it: stream_options={"include_usage": True}' },
        { at: at("e-trap"), text: "The chunk with the usage has no choices" },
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
          to={39}
          focus={[
            { lines: [32], at: at("s-option", "setting"), tone: "blue" },
            { lines: [35, 36], at: at("s-chunk"), tone: "violet" },
            { lines: [37], at: at("s-chunk", "only"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "solution", at: out - 40 }] }]} />
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("u-one"), text: "Streaming isn't faster. It makes the waiting disappear" },
        { at: at("u-two"), text: "Yield one event per token, and say when you're done" },
        { at: at("u-three"), text: "Errors must be events. The status is already sent" },
      ]}
      next="tool calling"
      nextAt={at("u-next", "Next,")}
    />
  );
};
