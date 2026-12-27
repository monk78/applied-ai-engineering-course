import type { CSSProperties } from "react";
import { useCurrentFrame } from "remotion";
import type { Demo } from "../lib/schema";
import { ramp } from "../lib/scene";
import { color, font } from "../theme/tokens";
import { Panel } from "./Panel";

type Recorded = Demo["sessions"][string][number];

/** A recorded command, the frame its typing starts, and the frame its output appears. */
export type TerminalStep = { run: Recorded; typeAt: number; outputAt?: number };

type Props = {
  steps: TerminalStep[];
  /** Height of the text area, used to scroll once the output is taller than the window. */
  height: number;
  title?: string;
  cwd?: string;
  fontSize?: number;
  /** Wraps longer output lines, as a real terminal of this width does. */
  columns?: number;
  style?: CSSProperties;
};

const FRAMES_PER_CHAR = 1.5;
/** A long command is typed faster, so that nobody waits for it. */
const framesPerChar = (text: string) => Math.min(FRAMES_PER_CHAR, 48 / Math.max(1, text.length));
const RUN_DELAY = 9;

/** What stands in front of the second line of a command. The database prompt `db=#` becomes `db-#`. */
const continued = (prompt: string) =>
  /=[#>] $/.test(prompt) ? prompt.replace(/=(?=[#>] $)/, "-") : prompt === ">>> " ? "... " : "> ";

type Row = {
  key: string;
  prompt?: string;
  typed?: boolean;
  text: string;
  caret: boolean;
  error?: boolean;
  opacity: number;
};

const wrap = (text: string, columns: number) => {
  const parts: string[] = [];
  let rest = text;
  while (rest.length > columns) {
    parts.push(rest.slice(0, columns));
    rest = rest.slice(columns);
  }
  return [...parts, rest];
};

/** Plays back commands recorded by `npm run course capture`. It cannot show invented output. */
export const Terminal = ({
  steps,
  height,
  title = "Terminal",
  cwd = "~/assistant",
  fontSize = 28,
  columns = Infinity,
  style,
}: Props) => {
  const frame = useCurrentFrame();
  const lineHeight = Math.round(fontSize * 1.6);
  const rows: Row[] = [];
  const blink = Math.floor(frame / 16) % 2 === 0;
  let used = 0;

  const promptFor = (run: Recorded) => run.prompt ?? (run.kind === "repl" ? ">>> " : `${cwd} $ `);

  steps.forEach(({ run, typeAt, outputAt }, i) => {
    const previous = steps[i - 1];
    const previousDone = previous ? (previous.outputAt ?? typedBy(previous)) : -1;
    if (frame < previousDone) return;

    const typed = Math.max(0, Math.floor((frame - typeAt) / framesPerChar(run.input)));
    const done = frame >= (outputAt ?? typedBy({ run, typeAt }));
    // A server that is already running writes without being asked.
    if (run.kind !== "log") {
      const lines = run.input.slice(0, typed).split("\n");
      lines.forEach((text, l) => {
        const prompt = l === 0 ? promptFor(run) : continued(promptFor(run));
        const parts = wrap(prompt + text, columns);
        parts.forEach((part, n) =>
          rows.push({
            key: `${i}-in-${l}-${n}`,
            prompt: n === 0 ? prompt : undefined,
            text: n === 0 ? part.slice(prompt.length) : part,
            typed: true,
            caret:
              l === lines.length - 1 &&
              n === parts.length - 1 &&
              !done &&
              (typed > 0 && typed < run.input.length ? true : blink),
            opacity: 1,
          }),
        );
      });
    }
    if (!done || !run.output) return;
    const printed = run.output.replace(/\n$/, "").split("\n");
    // The database names the line with the error. For other programs, it's the last one.
    const marked = run.kind === "repl" && printed.some((text) => text.startsWith("ERROR:"));
    const lines = printed.flatMap((text, n) => wrap(text, columns).map((part) => ({ text: part, n })));
    lines.forEach(({ text, n }, l) =>
      rows.push({
        key: `${i}-out-${l}`,
        text,
        caret: false,
        error: run.exitCode !== 0 && (marked ? text.startsWith("ERROR:") : n === printed.length - 1),
        opacity: ramp(frame, (outputAt ?? typedBy({ run, typeAt })) + l, 5),
      }),
    );
  });
  used = rows.filter((row) => row.opacity > 0).length * lineHeight;
  const scroll = Math.max(0, used - (height - 48));

  return (
    <Panel title={title} style={{ height: height + 54, ...style }}>
      <div
        style={{
          padding: "24px 30px",
          transform: `translateY(${-scroll}px)`,
          fontFamily: font.mono,
          fontSize,
          lineHeight: `${lineHeight}px`,
          fontVariantLigatures: "none",
          whiteSpace: "pre",
        }}
      >
        {rows.map((row) => (
          <div key={row.key} style={{ height: lineHeight, opacity: row.opacity, display: "flex" }}>
            {row.prompt ? <span style={{ color: color.violet }}>{row.prompt}</span> : null}
            <span style={{ color: row.error ? color.red : row.typed ? color.text : color.textSoft }}>
              {row.text}
            </span>
            {row.caret ? (
              <span
                style={{
                  width: fontSize * 0.55,
                  height: fontSize * 1.15,
                  alignSelf: "center",
                  background: color.textSoft,
                }}
              />
            ) : null}
          </div>
        ))}
      </div>
    </Panel>
  );
};

/** Frame at which a command has been typed and Enter pressed. */
export const typedBy = ({ run, typeAt }: Pick<TerminalStep, "run" | "typeAt">) =>
  run.kind === "log" ? typeAt : Math.ceil(typeAt + run.input.length * framesPerChar(run.input) + RUN_DELAY);
