import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Mono,
  Recap,
  Reveal,
  Walkthrough,
} from "../../components";
import { ramp, useCues } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const W = STAGE.width;
const FETCHING = "src/research_assistant/fetching.py";

/** Bars on a time axis: solid is work, hatched is waiting. */
const Timeline = ({
  rows,
  seconds,
  axisAt,
}: {
  rows: { name: string; from: number; to: number; at: number; tone: Tone }[];
  seconds: number;
  axisAt: number;
}) => {
  const frame = useCurrentFrame();
  const left = 190;
  const unit = (W - left - 40) / 3;
  return (
    <svg width={W} height={rows.length * 86 + 70} style={{ overflow: "visible" }}>
      {rows.map((row, i) => {
        const y = i * 86;
        const width = (row.to - row.from) * unit;
        return (
          <g key={row.name} opacity={ramp(frame, row.at)}>
            <text x={0} y={y + 46} fill={color.text} fontFamily={font.mono} fontSize={34}>
              {row.name}
            </text>
            <rect
              x={left + row.from * unit}
              y={y + 6}
              width={width}
              height={62}
              rx={8}
              fill={toneColor[row.tone]}
              opacity={0.16}
            />
            <rect
              x={left + row.from * unit}
              y={y + 6}
              width={width * ramp(frame, row.at, 30)}
              height={62}
              rx={8}
              fill="none"
              stroke={toneColor[row.tone]}
              strokeWidth={3}
              strokeDasharray="10 8"
            />
            <text
              x={left + row.from * unit + 24}
              y={y + 48}
              fill={toneColor[row.tone]}
              fontFamily={font.sans}
              fontSize={30}
            >
              waiting
            </text>
          </g>
        );
      })}
      <g opacity={ramp(frame, axisAt)}>
        <path
          d={`M${left} ${rows.length * 86 + 16} H${left + seconds * unit}`}
          stroke={color.textSoft}
          strokeWidth={3}
        />
        <text
          x={left + seconds * unit}
          y={rows.length * 86 + 58}
          textAnchor="end"
          fill={color.text}
          fontFamily={font.sans}
          fontSize={34}
        >
          {seconds} {seconds === 1 ? "second" : "seconds"}
        </text>
      </g>
    </svg>
  );
};

export const Intro = () => {
  const { at } = useCues();
  const swap = at("intro-goal", "same");
  const box = { position: "absolute", left: 120, top: 460, width: W } as const;
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 1, episode 12" title="Async and await" />
      <Reveal at={8} until={swap - 8} style={box}>
        <Timeline
          seconds={3}
          axisAt={at("intro-one", "Three")}
          rows={[
            { name: "Adam", from: 0, to: 1, at: at("intro-one", "wait"), tone: "blue" },
            { name: "BERT", from: 1, to: 2, at: at("intro-one", "more"), tone: "violet" },
            { name: "GPT", from: 2, to: 3, at: at("intro-one", "more", 2), tone: "amber" },
          ]}
        />
      </Reveal>
      <Reveal at={swap} style={box}>
        <Timeline
          seconds={1}
          axisAt={swap + 40}
          rows={[
            { name: "Adam", from: 0, to: 1, at: swap + 6, tone: "blue" },
            { name: "BERT", from: 0, to: 1, at: swap + 12, tone: "violet" },
            { name: "GPT", from: 0, to: 1, at: swap + 18, tone: "amber" },
          ]}
        />
      </Reveal>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at } = useCues();
  const cards = at("c-concurrency");
  const kind = (when: number, tone: Tone, title: string, body: string) => (
    <Reveal
      at={when}
      style={{
        padding: "36px 42px",
        borderRadius: 14,
        border: `2px ${tone === "amber" ? "dashed" : "solid"} ${toneColor[tone]}`,
        background: color.panel,
        fontFamily: font.sans,
      }}
    >
      <div style={{ fontSize: 48, fontWeight: 600, color: toneColor[tone] }}>{title}</div>
      <div style={{ marginTop: 12, fontSize: 36, color: color.text }}>{body}</div>
    </Reveal>
  );
  return (
    <>
      <Layer at={4} until={cards}>
        <div style={{ display: "flex", flexDirection: "column", gap: 36, paddingTop: 20 }}>
          {kind(at("c-work", "working"), "blue", "Working", "A big calculation: the processor is busy")}
          {kind(at("c-work", "waiting"), "amber", "Waiting", "A website, a database, a language model")}
        </div>
      </Layer>
      <Cards
        cards={[
          {
            at: at("c-concurrency", "Doing"),
            name: "Concurrency",
            example: "wait for A, start B",
            meaning: "Several things in overlapping time",
            tone: "blue",
          },
          {
            at: at("c-coroutine"),
            name: "Coroutine",
            example: "async def fetch(title):",
            meaning: "A function that can pause, and continue later",
            tone: "violet",
          },
          {
            at: at("c-await"),
            name: "await",
            example: "await asyncio.sleep(1)",
            meaning: "Pause here. Do something else until it is ready",
            tone: "green",
          },
        ]}
      />
    </>
  );
};

export const Why = () => {
  const { at } = useCues();
  const frame = useCurrentFrame();
  const swap = at("w-numbers");
  const people = Array.from({ length: 48 });
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 26, maxWidth: 1400 }}>
        {people.map((_, i) => {
          const served = i === 0 ? ramp(frame, 20) : ramp(frame, swap + 20 + i * 2);
          const waits = i === 0 ? 0 : ramp(frame, at("w-llm", "other")) * (1 - served);
          return (
            <svg key={i} viewBox="0 0 60 70" opacity={0.25 + 0.75 * Math.max(served, waits)}>
              <g
                fill="none"
                stroke={served > 0.5 ? color.green : waits > 0.5 ? color.amber : color.textSoft}
                strokeWidth={4}
              >
                <circle cx={30} cy={20} r={13} />
                <path d="M6 66 c0 -34 48 -34 48 0" />
              </g>
            </svg>
          );
        })}
      </div>
      <Layer at={at("w-llm", "waits")} until={swap}>
        <div style={{ marginTop: 540, fontFamily: font.sans, fontSize: 40, color: color.amber }}>
          One user is served, all the others wait
        </div>
      </Layer>
      <Layer at={at("w-numbers", "hundreds")}>
        <div style={{ marginTop: 540, fontFamily: font.sans, fontSize: 40, color: color.green }}>
          The waiting time of one user serves the next
        </div>
      </Layer>
    </>
  );
};

const Pot = ({
  x,
  name,
  busy,
  tone,
  at,
}: {
  x: number;
  name: string;
  busy: [number, number][];
  tone: Tone;
  at: number;
}) => {
  const frame = useCurrentFrame();
  const active = busy.some(([from, to]) => frame >= from && frame < to);
  return (
    <g transform={`translate(${x} 0)`} opacity={ramp(frame, at)}>
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${110 + i * 60} ${150 - ((frame * 0.7 + i * 20) % 40)} c-14 -18 14 -26 0 -46`}
          fill="none"
          stroke={color.textSoft}
          strokeWidth={4}
          opacity={0.4}
        />
      ))}
      <path
        d="M40 190 H300 V330 a30 30 0 0 1 -30 30 H70 a30 30 0 0 1 -30 -30 Z"
        fill={active ? color.panel : "none"}
        stroke={active ? toneColor[tone] : color.line}
        strokeWidth={active ? 7 : 5}
      />
      <path
        d="M12 220 H40 M300 220 H328 M24 190 H316"
        stroke={active ? toneColor[tone] : color.line}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <text x={170} y={290} textAnchor="middle" fill={color.text} fontFamily={font.sans} fontSize={36}>
        {name}
      </text>
      <text
        x={170}
        y={440}
        textAnchor="middle"
        fill={toneColor[tone]}
        opacity={active ? 1 : 0}
        fontFamily={font.sans}
        fontSize={34}
      >
        the cook is here
      </text>
    </g>
  );
};

export const Analogy = () => {
  const { at, end } = useCues();
  const sauce = at("a-switch", "sauce");
  const vegetables = at("a-switch", "vegetables");
  const timer = at("a-switch", "timer");
  return (
    <>
      <svg width={W} height={480}>
        <Pot
          x={80}
          name="Pasta"
          tone="blue"
          at={at("a-cook", "three")}
          busy={[
            [at("a-cook", "pasta"), sauce],
            [timer, end("a-switch")],
          ]}
        />
        <Pot x={640} name="Sauce" tone="violet" at={at("a-cook", "three") + 8} busy={[[sauce, vegetables]]} />
        <Pot
          x={1200}
          name="Vegetables"
          tone="green"
          at={at("a-cook", "three") + 16}
          busy={[[vegetables, timer]]}
        />
      </svg>
      <Reveal
        at={at("a-limit", "cook", 2)}
        style={{ marginTop: 40, fontFamily: font.sans, fontSize: 40, color: color.text }}
      >
        Wait for many things, but do <span style={{ color: color.amber }}>one thing at a time</span>
      </Reveal>
    </>
  );
};

export const Loop = () => {
  const { at, end } = useCues();
  const next = at("l-pause", "picks");
  const back = at("l-back");
  const node = { w: 380, h: 170 };
  return (
    <>
      <Diagram
        width={W}
        height={510}
        nodes={[
          {
            id: "loop",
            x: 650,
            y: 330,
            w: 380,
            h: 170,
            title: "Event loop",
            detail: "who can continue?",
            at: at("l-loop"),
            active: [
              [at("l-pause", "hands"), next],
              [at("l-key"), at("l-key", "never")],
            ],
          },
          {
            id: "a",
            x: 0,
            y: 20,
            ...node,
            title: "Adam",
            detail: "await download",
            tone: "violet",
            at: at("l-loop", "tasks"),
            active: [
              [at("l-loop", "runs"), at("l-pause", "hands")],
              [back, end("l-back")],
            ],
          },
          {
            id: "b",
            x: 650,
            y: 20,
            ...node,
            title: "BERT",
            detail: "await download",
            tone: "violet",
            at: at("l-loop", "tasks") + 8,
            active: [[next, at("l-pause", "again")]],
          },
          {
            id: "c",
            x: 1300,
            y: 20,
            ...node,
            title: "GPT",
            detail: "await download",
            tone: "violet",
            at: at("l-loop", "tasks") + 16,
            active: [[at("l-pause", "again"), back]],
          },
        ]}
        edges={[
          {
            from: "loop",
            to: "a",
            exit: "left",
            enter: "bottom",
            at: at("l-loop", "runs"),
            flow: [at("l-loop", "runs"), next],
            tone: "violet",
          },
          {
            from: "loop",
            to: "b",
            exit: "top",
            enter: "bottom",
            at: next,
            flow: [next, back],
            tone: "violet",
          },
          {
            from: "loop",
            to: "c",
            exit: "right",
            enter: "bottom",
            at: at("l-pause", "again"),
            flow: [at("l-pause", "again"), back],
            tone: "violet",
          },
        ]}
      />
      <Reveal
        at={at("l-key", "never")}
        style={{ marginTop: 50, fontFamily: font.sans, fontSize: 38, color: color.text }}
      >
        A task gives up control only at an <Mono tone="violet">await</Mono>
      </Reveal>
    </>
  );
};

export const Slow = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="one_by_one.py"
      focus={[
        { lines: [6], at: at("s-run", "Sleep"), tone: "amber" },
        { lines: [11, 12], at: at("s-run", "start") },
        { lines: [], at: at("s-result") },
      ]}
      plays={[{ session: "one-by-one", at: at("s-run", "start"), outputAt: at("s-result") - 20 }]}
    />
  );
};

export const Coroutine = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="download.py"
      focus={[
        { lines: [4], at: at("k-def", "before"), tone: "violet" },
        { lines: [6], at: at("k-def", "await"), tone: "green" },
        { lines: [], at: at("k-call") },
      ]}
      plays={[
        { session: "coroutine", at: at("k-def", "normal") - 40 },
        { session: "coroutine", step: 1, at: at("k-def", "normal") },
        { session: "coroutine", step: 2, at: at("k-call") },
        { session: "coroutine", step: 3, at: at("k-call", "only") - 20 },
        { session: "coroutine", step: 4, at: at("k-run") },
      ]}
    />
  );
};

export const Together = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="together.py"
      from={7}
      focus={[
        { lines: [8], at: at("g-group", "task") },
        { lines: [10], at: at("g-group", "Create"), tone: "violet" },
        { lines: [9, 10], at: at("g-group", "three"), tone: "violet" },
        { lines: [8], at: at("g-with"), tone: "green" },
        { lines: [], at: at("g-run") },
      ]}
      plays={[{ session: "together", at: at("g-run") - 50 }]}
    />
  );
};

export const Lines = () => (
  <Walkthrough
    filename={FETCHING}
    from={10}
    notes={[
      { beat: "l12", lines: [12], title: "A gate", body: "Lets only a few tasks through.", tone: "violet" },
      { beat: "l15", lines: [15], title: "Wait at the gate", body: "Until somebody comes out." },
      { beat: "l19", lines: [19], title: "A task per title", body: "All start, most wait.", tone: "green" },
      { beat: "l20", lines: [20], title: "The results", body: "In the order of the titles.", tone: "amber" },
    ]}
  />
);

export const Terminal = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="library.py"
      focus={[
        { lines: [6], at: at("t-code", "six") },
        { lines: [8, 10], at: at("t-code", "limits"), tone: "violet" },
        { lines: [], at: at("t-run") },
      ]}
      plays={[{ session: "library", at: at("t-code", "limits") - 20, outputAt: at("t-run") }]}
    />
  );
};

export const MistakeAwait = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="no_await.py"
      from={6}
      focus={[{ lines: [7], at: at("m1-code", "call"), tone: "red" }]}
      plays={[{ session: "no-await", at: at("m1-error") - 50 }]}
      fix={{ at: at("m1-error", "look"), code: 'file = await fetch("Adam")' }}
    />
  );
};

export const MistakeBlocking = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="blocking.py"
      from={5}
      focus={[{ lines: [6], at: at("m2-code", "inside"), tone: "red" }]}
      plays={[{ session: "blocking", at: at("m2-error") - 50 }]}
      fix={{ at: at("m2-error", "Inside"), code: "await asyncio.sleep(1)" }}
    />
  );
};

export const MistakeRow = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="in_a_row.py"
      from={7}
      focus={[{ lines: [9], at: at("m3-code", "await"), tone: "red" }]}
      plays={[{ session: "in-a-row", at: at("m3-error") - 60 }]}
      fix={{ at: at("m3-error", "put"), code: "group.create_task(fetch(title))" }}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-start", "Write"), text: "Fetch a paper, but give up after one second" },
        {
          at: at("e-second"),
          text: (
            <>
              Use <Mono>async with asyncio.timeout(1)</Mono>
            </>
          ),
        },
        { at: at("e-pause"), text: "Test a fast and a slow download at the same time" },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="timeout.py"
      from={9}
      to={22}
      focus={[
        { lines: [11, 12], at: at("z-code", "block"), tone: "violet" },
        { lines: [13, 14], at: at("z-code", "except"), tone: "amber" },
        { lines: [19, 20], at: at("z-run") },
      ]}
      plays={[{ session: "solution", at: at("z-run") - 60, outputAt: at("z-run") }]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "Async"), text: "Async helps when a program waits, not when it calculates" },
        {
          at: at("sum-2"),
          text: (
            <>
              A call only creates a coroutine. <Mono>await</Mono> runs it
            </>
          ),
        },
        { at: at("sum-3"), text: "A task group runs many at once, and waits for all" },
        { at: at("sum-4"), text: "Never block the event loop" },
      ]}
      nextAt={at("sum-next")}
      next="Testing with pytest"
    />
  );
};
