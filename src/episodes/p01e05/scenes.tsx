import type { ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  CodeBlock,
  EpisodeTitle,
  ExerciseTasks,
  Explained,
  Mistake,
  Mono,
  Recap,
  Reveal,
  SolutionRun,
  Terminal as TerminalWindow,
  useSessionSteps,
  Walkthrough,
} from "../../components";
import { ramp, useCues } from "../../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../../theme/tokens";

const W = STAGE.width;
const H = STAGE.height;

const FOUR_LINES = `recent = []
for paper in papers:
    if paper["year"] >= 2015:
        recent.append(paper["title"])`;
const ONE_LINE = `recent = [p["title"] for p in papers if p["year"] >= 2015]`;

export const Intro = () => {
  const { at } = useCues();
  const swap = at("intro-goal", "single");
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 1, episode 5" title="Comprehensions, iterators and generators" />
      <Reveal
        at={at("intro-one", "loop")}
        until={swap - 8}
        style={{ position: "absolute", left: 120, top: 450, width: W }}
      >
        <CodeBlock code={FOUR_LINES} fontSize={36} />
      </Reveal>
      <Reveal at={swap} style={{ position: "absolute", left: 120, top: 450, width: W }}>
        <CodeBlock code={ONE_LINE} fontSize={42} />
      </Reveal>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at } = useCues();
  const row = (when: number, name: string, code: string, meaning: string, tone: Tone) => (
    <Reveal
      at={when}
      style={{
        display: "flex",
        alignItems: "center",
        height: 186,
        borderTop: `1px solid ${color.line}`,
        fontFamily: font.sans,
      }}
    >
      <div style={{ width: 440, fontSize: 46, fontWeight: 600, color: toneColor[tone] }}>{name}</div>
      <div>
        <div style={{ fontFamily: font.mono, fontSize: 36, color: color.text }}>{code}</div>
        <div style={{ marginTop: 14, fontSize: 34, color: color.textSoft }}>{meaning}</div>
      </div>
    </Reveal>
  );
  return (
    <div style={{ paddingTop: 20 }}>
      {row(
        at("c-comp", "comprehension"),
        "Comprehension",
        "[year + 1 for year in years]",
        "A new collection from an old one, in one line",
        "blue",
      )}
      {row(
        at("c-iter"),
        "Iterator",
        "next(position)",
        "One value at a time, and it remembers where it is",
        "amber",
      )}
      {row(
        at("c-gen"),
        "Generator",
        "yield year",
        "A function that makes the next value when asked",
        "violet",
      )}
    </div>
  );
};

/** Boxes in memory: all at once for a list, one at a time for a generator. */
const Memory = ({ from, stream }: { from: number; stream: number }) => {
  const frame = useCurrentFrame();
  const count = 40;
  const current = Math.floor(Math.max(0, frame - stream) / 6) % count;
  const strip = (lit: (i: number) => number, tone: Tone) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(40, 1fr)", gap: 8, marginTop: 18 }}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} style={{ height: 64, borderRadius: 6, border: `1px solid ${color.line}` }}>
          <div
            style={{ height: "100%", borderRadius: 6, background: toneColor[tone], opacity: lit(i) * 0.85 }}
          />
        </div>
      ))}
    </div>
  );
  const label = { fontFamily: font.sans, fontSize: 34, color: color.text };
  return (
    <>
      <Reveal at={from}>
        <div style={label}>A list: every value is in memory at the same time</div>
        {strip((i) => ramp(frame, from + 10 + i * 1.5, 8), "amber")}
      </Reveal>
      <Reveal at={stream} style={{ marginTop: 40 }}>
        <div style={label}>A generator: one value at a time</div>
        {strip((i) => (i === current ? 1 : 0), "violet")}
      </Reveal>
    </>
  );
};

export const Why = () => {
  const { at } = useCues();
  const memory = at("w-memory");
  return (
    <>
      <Reveal at={at("w-long", "four")} until={memory - 10} style={{ position: "absolute", inset: 0 }}>
        <CodeBlock
          code={FOUR_LINES}
          filename="Four lines"
          fontSize={34}
          focus={[
            { lines: [], at: 0 },
            { lines: [1], at: at("w-long", "empty") },
            { lines: [2], at: at("w-long", "loop") },
            { lines: [3], at: at("w-long", "condition") },
            { lines: [4], at: at("w-long", "append") },
            { lines: [], at: at("w-long", "idea") },
          ]}
        />
      </Reveal>
      <Reveal
        at={at("w-short")}
        until={memory - 10}
        style={{ position: "absolute", top: 370, left: 0, right: 0 }}
      >
        <CodeBlock code={ONE_LINE} filename="One line" fontSize={38} />
      </Reveal>
      <div style={{ position: "absolute", top: 60, left: 0, right: 0 }}>
        <Memory from={at("w-memory", "list")} stream={at("w-stream")} />
      </div>
    </>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  const side = (
    when: number,
    left: boolean,
    title: string,
    name: string,
    tone: Tone,
    lines: string[],
    art: ReactNode,
  ) => (
    <Reveal
      at={when}
      style={{
        flex: 1,
        paddingLeft: left ? 0 : 60,
        borderLeft: left ? undefined : `1px solid ${color.line}`,
        fontFamily: font.sans,
      }}
    >
      <div style={{ height: 170, display: "flex", alignItems: "flex-end", gap: 14 }}>{art}</div>
      <div style={{ marginTop: 28, fontSize: 44, fontWeight: 600, color: color.text }}>{title}</div>
      <div style={{ fontFamily: font.mono, fontSize: 34, color: toneColor[tone] }}>{name}</div>
      {lines.map((l) => (
        <div key={l} style={{ marginTop: 14, fontSize: 32, color: color.textSoft }}>
          {l}
        </div>
      ))}
    </Reveal>
  );
  const bottle = (i: number) => (
    <div
      key={i}
      style={{ width: 52, height: 150, display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <div style={{ width: 18, height: 34, background: `${color.blue}66`, borderRadius: "4px 4px 0 0" }} />
      <div
        style={{
          width: 52,
          flex: 1,
          background: `${color.blue}66`,
          border: `2px solid ${color.blue}`,
          borderRadius: 12,
        }}
      />
    </div>
  );
  return (
    <>
      <div style={{ display: "flex" }}>
        {side(
          at("a-list", "list"),
          true,
          "A crate of bottles",
          "list",
          "blue",
          ["Filled in advance", "Count them, take any one", "You carry the whole crate"],
          <>{[0, 1, 2, 3, 4, 5, 6, 7].map(bottle)}</>,
        )}
        {side(
          at("a-gen"),
          false,
          "A tap",
          "generator",
          "violet",
          ["Nothing flows until you open it", "As much as you ask for", "You carry one glass"],
          <Tap from={at("a-gen", "open")} />,
        )}
      </div>
      <Reveal
        at={at("a-limit", "generator")}
        style={{
          position: "absolute",
          top: 530,
          left: 0,
          right: 0,
          paddingTop: 26,
          borderTop: `1px solid ${color.line}`,
          fontFamily: font.sans,
          fontSize: 36,
          color: color.text,
        }}
      >
        Unlike a tap, a generator runs only once
      </Reveal>
    </>
  );
};

/** A tap that starts dripping at a frame. */
const Tap = ({ from }: { from: number }) => {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - from);
  return (
    <svg width={300} height={170} viewBox="0 0 300 170">
      <g fill="none" stroke={color.violet} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 40h120a40 40 0 0 1 40 40v10" />
        <path d="M20 66h112a22 22 0 0 1 22 22v2h26" />
        <path d="M86 40V18M62 18h48" />
      </g>
      {frame >= from &&
        [0, 1, 2].map((i) => {
          const p = ((t + i * 14) % 42) / 42;
          return (
            <circle key={i} cx={167} cy={100 + p * p * 62} r={7} fill={color.blue} opacity={1 - p * 0.6} />
          );
        })}
    </svg>
  );
};

export const Anatomy = () => {
  const { at } = useCues();
  const frame = useCurrentFrame();
  const all = at("an-value", "loop");
  const parts: { text: string; when: number; until: number; tone: Tone; label: string }[] = [
    {
      text: 'paper["title"] ',
      when: at("an-value"),
      until: all,
      tone: "green",
      label: "The value to collect",
    },
    {
      text: "for paper in papers ",
      when: at("an-for", "paper"),
      until: at("an-if"),
      tone: "blue",
      label: "The loop",
    },
    {
      text: 'if paper["year"] >= 2015',
      when: at("an-if"),
      until: at("an-value"),
      tone: "amber",
      label: "The filter, optional",
    },
  ];
  const order = [all, at("an-value", "filter"), at("an-value", "collect")];
  return (
    <div style={{ paddingTop: 130 }}>
      <Reveal
        at={8}
        style={{
          display: "flex",
          fontFamily: font.mono,
          fontSize: 42,
          whiteSpace: "pre",
          fontVariantLigatures: "none",
          color: color.text,
        }}
      >
        <span style={{ color: toneColor.violet }}>[</span>
        {parts.map((p, i) => {
          const on = ramp(frame, p.when, 12);
          const dim = ramp(frame, at("an-for"), 12) * (1 - on) * (1 - ramp(frame, all, 12));
          return (
            <span
              key={p.text}
              style={{
                position: "relative",
                opacity: 1 - dim * 0.65,
                color: on > 0.5 ? toneColor[p.tone] : color.text,
              }}
            >
              {p.text}
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: 84,
                  borderTop: `3px solid ${toneColor[p.tone]}`,
                  paddingTop: 16,
                  right: 26,
                  opacity: on,
                  fontFamily: font.sans,
                  fontSize: 34,
                  color: toneColor[p.tone],
                  whiteSpace: "normal",
                }}
              >
                {p.label}
              </span>
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: -92,
                  opacity: ramp(frame, order[[2, 0, 1][i]!]!, 12),
                  fontFamily: font.sans,
                  fontSize: 44,
                  color: toneColor[p.tone],
                }}
              >
                {[3, 1, 2][i]}
              </span>
            </span>
          );
        })}
        <span style={{ color: toneColor.violet }}>]</span>
      </Reveal>
      <Reveal
        at={at("an-value", "square")}
        style={{ marginTop: 260, fontFamily: font.sans, fontSize: 40, color: color.text }}
      >
        <Mono tone="violet">[ ]</Mono> around it: the result is a list
      </Reveal>
    </div>
  );
};

export const Comprehensions = () => {
  const { at } = useCues();
  const steps = useSessionSteps("comprehensions", [
    { at: at("r-map") },
    { at: at("r-map", "comprehension") },
    { at: at("r-filter") },
    { at: at("r-dict") },
    { at: at("r-sum") },
  ]);
  return (
    <Explained
      width={1160}
      terms={[
        { at: at("r-map", "comprehension"), term: "[ ... ]", code: true, body: "Builds a list" },
        { at: at("r-filter"), term: "if", code: true, tone: "amber", body: "Keeps some of the values" },
        {
          at: at("r-dict"),
          term: "{key: value ...}",
          code: true,
          tone: "violet",
          body: "Builds a dictionary",
        },
        { at: at("r-sum"), term: "sum( ... )", code: true, tone: "green", body: "Values arrive one by one" },
      ]}
    >
      <TerminalWindow height={H - 94} fontSize={29} steps={steps} />
    </Explained>
  );
};

export const Iterator = () => {
  const { at } = useCues();
  const steps = useSessionSteps("iterator", [
    { at: 10 },
    { at: at("i-iter", "takes") - 10 },
    { at: at("i-next") },
    { at: at("i-next", "second") - 20 },
    { at: at("i-stop") - 6 },
  ]);
  return (
    <Explained
      width={1060}
      terms={[
        {
          at: at("i-iter", "takes"),
          term: "iter",
          code: true,
          tone: "amber",
          body: "Makes a bookmark for the list",
        },
        { at: at("i-next"), term: "next", code: true, body: "Gives one value and moves on" },
        {
          at: at("i-stop", "StopIteration"),
          term: "StopIteration",
          code: true,
          tone: "violet",
          body: "No values left. This ends a for loop",
        },
      ]}
    >
      <TerminalWindow height={H - 94} fontSize={29} steps={steps} />
    </Explained>
  );
};

export const Lazy = () => {
  const { at, file, session } = useCues();
  const run = session("lazy")[0]!;
  return (
    <div style={{ display: "flex", gap: 30 }}>
      <CodeBlock
        code={file("lazy.py")}
        filename="lazy.py"
        fontSize={30}
        style={{ width: 900, height: 660 }}
        focus={[
          { lines: [], at: 0 },
          { lines: [3, 5], at: at("g-yield", "yield"), tone: "violet" },
          { lines: [8], at: at("g-call", "call") },
          { lines: [10], at: at("g-run") },
          { lines: [2, 3], at: at("g-run", "body"), tone: "violet" },
          { lines: [11], at: at("g-run", "print") },
          { lines: [4, 5], at: at("g-run", "resumes"), tone: "violet" },
        ]}
      />
      <TerminalWindow
        height={606}
        fontSize={32}
        style={{ flex: 1 }}
        steps={[{ run, typeAt: at("g-yield", "hands"), outputAt: at("g-call", "output") }]}
      />
    </div>
  );
};

export const Stream = () => {
  const { at, end, file } = useCues();
  const start = at("code-gen", "useful");
  return (
    <CodeBlock
      code={file("stream.py")}
      filename="stream.py"
      fontSize={34}
      style={{ height: 656 }}
      typing={[
        { from: 1, to: 7, at: start, duration: end("code-gen") - start - 20 },
        { from: 8, to: 10, at: at("code-use"), duration: end("code-use") - at("code-use") - 20 },
      ]}
    />
  );
};

export const Lines = () => (
  <Walkthrough
    filename="stream.py"
    fontSize={25}
    notes={[
      {
        beat: "l3",
        lines: [3],
        title: "A list of words",
        body: (
          <>
            <Mono>split</Mono> cuts the text at its spaces.
          </>
        ),
      },
      {
        beat: "l4",
        lines: [4],
        title: "Where pieces start",
        body: (
          <>
            <Mono>range(0, 9, 4)</Mono> gives 0, 4 and 8.
          </>
        ),
        tone: "amber",
      },
      {
        beat: "l5",
        lines: [5],
        title: "One piece",
        body: (
          <>
            <Mono>join</Mono> glues the words together. <Mono tone="violet">yield</Mono> hands them out, and
            waits.
          </>
        ),
        tone: "violet",
      },
      {
        beat: "l9",
        lines: [9],
        title: "Ask for the next",
        body: "Each piece is built when the loop asks for it.",
      },
    ]}
  />
);

export const Terminal = () => {
  const { at, file, session } = useCues();
  const words = file("stream.py")
    .split("\n")[7]!
    .replace(/^text = "|"$/g, "")
    .split(" ");
  const tones: Tone[] = ["blue", "violet", "green"];
  const frame = useCurrentFrame();
  const when = [at("t-out"), at("t-out", "four", 2), at("t-out", "single")];
  return (
    <>
      <TerminalWindow
        height={300}
        fontSize={34}
        steps={[{ run: session("run")[0]!, typeAt: at("t-run"), outputAt: at("t-out") }]}
      />
      <Reveal
        at={at("t-run", "nine")}
        style={{ marginTop: 60, display: "flex", gap: 14, fontFamily: font.mono, fontSize: 31 }}
      >
        {words.map((w, i) => {
          const g = Math.floor(i / 4);
          const on = ramp(frame, when[g]!, 12);
          return (
            <span
              key={i}
              style={{
                position: "relative",
                padding: "16px 18px",
                borderRadius: 10,
                border: `2px solid ${color.line}`,
                color: color.text,
              }}
            >
              <span
                style={{
                  position: "absolute",
                  inset: -2,
                  borderRadius: 10,
                  border: `2px solid ${toneColor[tones[g]!]}`,
                  background: `${toneColor[tones[g]!]}1c`,
                  opacity: on,
                }}
              />
              {w}
            </span>
          );
        })}
      </Reveal>
    </>
  );
};

export const MistakeOnce = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="used_up.py"
      from={1}
      to={4}
      bad={4}
      sessionName="used-up"
      codeAt={6}
      runAt={at("m1-error") - 45}
      fix={{ at: at("m1-error", "build"), code: "years = [year for year in [2014, 2017]]" }}
    />
  );
};

export const MistakePrint = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="not_a_list.py"
      from={1}
      to={3}
      bad={2}
      sessionName="not-a-list"
      codeAt={6}
      runAt={at("m2-error") - 45}
      fix={{ at: at("m2-error", "Change"), code: "lengths = [len(title) for title in titles]" }}
    />
  );
};

export const MistakeRemove = () => {
  const { at } = useCues();
  return (
    <Mistake
      file="skipping.py"
      from={1}
      to={5}
      bad={4}
      sessionName="skipping"
      codeAt={6}
      runAt={at("m3-error") - 45}
      fix={{ at: at("m3-error", "Build"), code: "years = [year for year in years if year >= 2015]" }}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-start", "Write"), text: "A comprehension: titles of all papers longer than 12 pages" },
        {
          at: at("e-second"),
          text: (
            <>
              A generator: <Mono>long_titles(papers, limit)</Mono>, one title at a time
            </>
          ),
        },
        {
          at: at("e-pause"),
          text: (
            <>
              Compare: <Mono>list(long_titles(papers, 12))</Mono>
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
    <SolutionRun
      filename="long_papers.py"
      sessionName="solution"
      fontSize={26}
      codeWidth={1080}
      focus={[
        { lines: [1, 2, 3, 4], at: at("s-code", "generator"), tone: "violet" },
        { lines: [11], at: at("s-code", "comprehension") },
        { lines: [], at: at("s-run") - 70 },
      ]}
      runAt={at("s-run") - 70}
      outputAt={at("s-run")}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "comprehension"), text: "A comprehension: loop, filter and value in one line" },
        { at: at("sum-2"), text: "A for loop asks an iterator until nothing is left" },
        {
          at: at("sum-3"),
          text: (
            <>
              <Mono tone="violet">yield</Mono> hands out a value and pauses
            </>
          ),
        },
        { at: at("sum-4"), text: "A generator saves memory, and works once" },
      ]}
      nextAt={at("sum-next")}
      next="Modules, packages and the standard library"
    />
  );
};
