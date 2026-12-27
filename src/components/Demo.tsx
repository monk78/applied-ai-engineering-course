import type { CSSProperties, ReactNode } from "react";
import { useCues } from "../lib/scene";
import { color, font, STAGE, type Tone } from "../theme/tokens";
import { CodeBlock, type FocusStep, type TypingStep } from "./CodeBlock";
import { InfoCard, part } from "./Lesson";
import { Reveal } from "./Reveal";
import { Terminal, typedBy, type TerminalStep } from "./Terminal";

const W = STAGE.width;
const H = STAGE.height;
const GAP = 24;
const MONO = 0.6;
const TITLE = 54;
const PADDING = 48;
const GUTTER = 96;
/** Below this, nobody can read it on a phone. Show the file in parts instead. */
const SMALLEST = 19;
/** A command is only made smaller to fit on one line down to this size. Then it continues on the next line. */
const COMMAND = 24;

const codeHeight = (lines: number, size: number) => TITLE + PADDING + lines * Math.round(size * 1.62);
const codeWidth = (chars: number, size: number) => GUTTER + 30 + chars * MONO * size;
const columnsIn = (width: number, size: number) => Math.floor((width - 62) / (MONO * size));

/** Room for the prompt in front of a command. */
const PROMPT = 14;

const rowsOf = (steps: TerminalStep[], columns: number) =>
  steps.reduce((rows, { run }) => {
    const printed = run.output ? run.output.replace(/\n$/, "").split("\n") : [];
    return (
      rows +
      (run.kind === "log"
        ? 0
        : run.input.split("\n").reduce((sum, line) => sum + Math.ceil((line.length + PROMPT) / columns), 0)) +
      printed.reduce((sum, line) => sum + Math.max(1, Math.ceil(line.length / columns)), 0)
    );
  }, 0);

type Fit = { side: boolean; code: number; terminal: number; codeBox: number; score: number };

/** Longest line the terminal will show, prompt included, and how many lines a width would break. */
const inputs = (steps: TerminalStep[]) =>
  Math.max(0, ...steps.flatMap(({ run }) => run.input.split("\n").map((line) => line.length + PROMPT + 1)));
const outputs = (steps: TerminalStep[]) => steps.flatMap(({ run }) => run.output.split("\n"));

/**
 * Finds the arrangement in which the code and everything the terminal will print are visible at once,
 * as large as possible. Below each other is preferred, because broken lines are hard to read.
 */
const fit = (code: string[], steps: TerminalStep[], height: number, layout?: "stack" | "side"): Fit => {
  const longest = Math.max(...code.map((line) => line.length), 1);
  const command = inputs(steps);
  const printed = outputs(steps);
  let best: Fit = { side: false, code: 16, terminal: 16, codeBox: W, score: -Infinity };
  // Code alone doesn't need room for a terminal.
  if (steps.length === 0) return best;
  const consider = (candidate: Omit<Fit, "score">, width: number) => {
    const columns = columnsIn(width, candidate.terminal);
    if (command > columns) return;
    const broken = printed.filter((line) => line.length > columns).length;
    const score =
      Math.min(candidate.code, candidate.terminal * 1.12) +
      0.2 * (candidate.code + candidate.terminal) -
      (candidate.side ? 4 : 0) -
      Math.min(broken * 1.5, 7);
    if (score > best.score) best = { ...candidate, score };
  };
  for (let size = 38; size >= SMALLEST; size--) {
    for (let small = Math.min(32, size); small >= SMALLEST; small--) {
      const needed = (width: number) =>
        TITLE + PADDING + rowsOf(steps, columnsIn(width, small)) * Math.round(small * 1.6);
      if (
        layout !== "side" &&
        codeWidth(longest, size) <= W &&
        codeHeight(code.length, size) + GAP + needed(W) <= height
      )
        consider({ side: false, code: size, terminal: small, codeBox: W }, W);
      if (layout === "stack" || codeHeight(code.length, size) > height) continue;
      const narrow = codeWidth(longest, size);
      for (const box of [narrow, Math.max(narrow, W * 0.5), Math.max(narrow, W * 0.58)]) {
        const rest = W - GAP - box;
        if (rest >= W * 0.28 && needed(rest) <= height)
          consider({ side: true, code: size, terminal: small, codeBox: box }, rest);
      }
    }
  }
  if (best.score === -Infinity)
    throw new Error(`${code.length} lines of code and their output do not fit. Show them in parts.`);
  return best;
};

export type Play = { session: string; step?: number; at: number; outputAt?: number };

/** Turns cues into terminal steps, none of which starts before the one above it has finished. */
export const usePlays = (plays: Play[]): TerminalStep[] => {
  const { session } = useCues();
  let free = 0;
  return plays.map(({ session: name, step = 0, at, outputAt }) => {
    const run = session(name)[step];
    if (!run) throw new Error(`Session "${name}" has no step ${step}`);
    const typeAt = Math.max(at, free);
    const shown = Math.max(typedBy({ run, typeAt }), outputAt ?? 0);
    free = shown + 8;
    return { run, typeAt, outputAt: shown };
  });
};

/**
 * Code and a recorded terminal together, in the arrangement and the size that fit.
 * Line numbers in `focus` and `typing` are those of the file.
 */
export const Demo = ({
  filename,
  title,
  code: given,
  from = 1,
  to,
  focus = [],
  typing,
  plays = [],
  terminalAt = 0,
  layout,
  fix,
  height = H,
}: {
  filename: string;
  /** Shown above the code instead of the file name. */
  title?: string;
  code?: string;
  from?: number;
  to?: number;
  focus?: FocusStep[];
  typing?: TypingStep[];
  plays?: Play[];
  terminalAt?: number;
  layout?: "stack" | "side";
  /** A corrected line, shown under both. */
  fix?: { at: number; code: string; label?: string };
  height?: number;
}) => {
  const { file } = useCues();
  const steps = usePlays(plays);
  const code = part((given ?? file(filename)).trimEnd(), from, to);
  const lines = code.split("\n");
  const space = height - (fix ? 84 : 0);
  const language = /\.(\w+)$/.exec(title ?? filename)?.[1];
  const block = (size: number, style?: CSSProperties) => (
    <CodeBlock
      code={code}
      language={language === "py" || !language ? "python" : language}
      firstLine={from}
      filename={title ?? filename}
      fontSize={size}
      style={style}
      typing={typing?.map((step) => ({ ...step, from: step.from - from + 1, to: step.to - from + 1 }))}
      focus={[
        { lines: [], at: 0 },
        ...focus.map((step) => ({ ...step, lines: step.lines.map((line) => line - from + 1) })),
      ]}
    />
  );
  const longest = Math.max(...lines.map((line) => line.length), 1);
  const alone = Math.min(
    38,
    Math.floor((space - TITLE - PADDING) / lines.length / 1.62),
    Math.floor((W - GUTTER - 30) / longest / MONO),
  );
  const size = fit(lines, steps, space, layout);
  const terminal = (width: number, box: number, style?: CSSProperties) => (
    <Reveal at={terminalAt} style={style}>
      <Terminal
        height={box - TITLE}
        fontSize={size.terminal}
        columns={columnsIn(width, size.terminal)}
        steps={steps}
      />
    </Reveal>
  );
  const top = codeHeight(lines.length, size.code);
  return (
    <>
      {steps.length === 0 ? (
        block(alone)
      ) : size.side ? (
        <div style={{ display: "flex", gap: GAP }}>
          {block(size.code, { width: size.codeBox, height: space, flexShrink: 0 })}
          {terminal(W - GAP - size.codeBox, space, { width: W - GAP - size.codeBox })}
        </div>
      ) : (
        <>
          {block(size.code)}
          {terminal(
            W,
            Math.min(
              space - top - GAP,
              TITLE + PADDING + (rowsOf(steps, columnsIn(W, size.terminal)) + 1) * size.terminal * 1.6,
            ),
            { marginTop: GAP },
          )}
        </>
      )}
      {fix && (
        <Reveal
          at={fix.at}
          style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 28, height: 60 }}
        >
          <span style={{ fontFamily: font.sans, fontSize: 30, color: color.textSoft }}>
            {fix.label ?? "Write this instead"}
          </span>
          <span style={{ fontFamily: font.mono, fontSize: 32, color: color.green, whiteSpace: "pre" }}>
            {fix.code}
          </span>
        </Reveal>
      )}
    </>
  );
};

/** Three or four cards below each other: a name, an example, and what it means. */
export const Cards = ({
  cards,
}: {
  cards: { at: number; name: string; example: string; meaning: string; tone: Tone }[];
}) => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: cards.length > 3 ? "1fr 1fr" : "1fr",
      gap: 24,
    }}
  >
    {cards.map((card) => (
      <InfoCard key={card.name} {...card} style={{ height: cards.length > 3 ? 260 : 194 }} />
    ))}
  </div>
);

/** Something that takes the whole stage between two moments. */
export const Layer = ({ at, until, children }: { at: number; until?: number; children: ReactNode }) => (
  <Reveal
    at={at}
    until={until === undefined ? undefined : until - 8}
    style={{ position: "absolute", left: 0, right: 0, top: 0 }}
  >
    {children}
  </Reveal>
);

/** Several terminals at once, such as a client and a server, in the largest size that shows all their output. */
export const Terminals = ({
  panes,
  height = H,
}: {
  panes: { title: string; plays: Play[]; at?: number }[];
  height?: number;
}) => {
  // The number of panes of a scene never changes, so the order of these hooks is stable.
  const steps = panes.map((pane) => usePlays(pane.plays));
  const gaps = GAP * (panes.length - 1);
  let size = 32;
  const needed = (i: number, at: number) =>
    TITLE + PADDING + rowsOf(steps[i]!, columnsIn(W, at)) * Math.round(at * 1.6);
  const total = (at: number) => panes.reduce((sum, _, i) => sum + needed(i, at), gaps);
  while (
    size > SMALLEST &&
    (total(size) > height || (size > COMMAND && inputs(steps.flat()) > columnsIn(W, size)))
  )
    size--;
  if (total(size) > height) throw new Error("The output of these terminals does not fit.");
  const spare = Math.min(40, (height - total(size)) / panes.length);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: GAP }}>
      {panes.map((pane, i) => (
        <Reveal key={pane.title} at={pane.at ?? 0}>
          <Terminal
            title={pane.title}
            height={needed(i, size) - TITLE + spare}
            fontSize={size}
            columns={columnsIn(W, size)}
            steps={steps[i]!}
          />
        </Reveal>
      ))}
    </div>
  );
};
