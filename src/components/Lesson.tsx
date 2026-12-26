import type { CSSProperties, ReactNode } from "react";
import { useCues } from "../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../theme/tokens";
import { CodeBlock } from "./CodeBlock";
import { Reveal } from "./Reveal";
import { Terminal, typedBy, type TerminalStep } from "./Terminal";

const H = STAGE.height;

export type LineNote = {
  /** The note is shown, and its lines are lit, while this beat is spoken. */
  beat: string;
  lines: number[];
  title: string;
  body: ReactNode;
  tone?: Tone;
};

/** A demo file on the left, and a note about the line being explained on the right. */
export const Walkthrough = ({
  filename,
  notes,
  fontSize = 29,
}: {
  filename: string;
  notes: LineNote[];
  fontSize?: number;
}) => {
  const { at, file, scene } = useCues();
  return (
    <div style={{ display: "flex", gap: 60 }}>
      <CodeBlock
        code={file(filename)}
        filename={filename}
        fontSize={fontSize}
        focus={notes.map((n) => ({ lines: n.lines, at: at(n.beat), tone: n.tone }))}
        style={{ width: 1060, height: H - 60 }}
      />
      <div style={{ flex: 1, position: "relative" }}>
        {notes.map((n, i) => {
          const next = notes[i + 1];
          return (
            <Reveal
              key={n.beat}
              at={at(n.beat) + 4}
              until={next ? at(next.beat) - 8 : scene.durationInFrames}
              style={{ position: "absolute", top: 90, left: 0, right: 0, fontFamily: font.sans }}
            >
              <div style={{ fontSize: 28, color: color.muted }}>
                {n.lines.length > 1
                  ? `Lines ${n.lines[0]} ${n.lines.length > 2 ? "to" : "and"} ${n.lines.at(-1)}`
                  : `Line ${n.lines[0]}`}
              </div>
              <div
                style={{ marginTop: 10, fontSize: 52, fontWeight: 600, color: toneColor[n.tone ?? "blue"] }}
              >
                {n.title}
              </div>
              <div style={{ marginTop: 22, fontSize: 36, lineHeight: 1.5, color: color.text }}>{n.body}</div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
};

/** The faulty lines above, what Python said about them below. */
export const Mistake = ({
  file: name,
  from,
  to,
  bad,
  sessionName,
  codeAt,
  runAt,
  fix,
}: {
  file: string;
  from: number;
  to: number;
  bad: number;
  sessionName: string;
  codeAt: number;
  runAt: number;
  /** The corrected line, shown under the error. */
  fix?: { at: number; code: string; label?: string };
}) => {
  const { file, session } = useCues();
  const run = session(sessionName)[0]!;
  const fontSize = 28;
  const codeHeight = 54 + 48 + (to - from + 1) * Math.round(fontSize * 1.62);
  const gap = 22;
  const code = file(name)
    .split("\n")
    .slice(from - 1, to)
    .join("\n");
  return (
    <>
      <Reveal at={codeAt}>
        <CodeBlock
          code={code}
          firstLine={from}
          filename={name}
          fontSize={fontSize}
          focus={[
            { lines: [], at: codeAt },
            { lines: [bad - from + 1], at: codeAt + 40, tone: "red" },
          ]}
        />
      </Reveal>
      <Reveal at={runAt - 14} style={{ marginTop: gap }}>
        <Terminal
          height={H - codeHeight - gap - 54 - (fix ? 92 : 0)}
          fontSize={26}
          steps={[{ run, typeAt: runAt }]}
        />
      </Reveal>
      {fix && (
        <Reveal
          at={fix.at}
          style={{ marginTop: gap, display: "flex", alignItems: "center", gap: 28, height: 70 }}
        >
          <span style={{ fontFamily: font.sans, fontSize: 30, color: color.textSoft }}>
            {fix.label ?? "Write this instead"}
          </span>
          <span style={{ fontFamily: font.mono, fontSize: 32, color: color.green }}>{fix.code}</span>
        </Reveal>
      )}
    </>
  );
};

/** A type, an example of it, and what it is for. */
export const InfoCard = ({
  at,
  name,
  example,
  meaning,
  tone,
  style,
}: {
  at: number;
  name: string;
  example: string;
  meaning: string;
  tone: Tone;
  style?: CSSProperties;
}) => (
  <Reveal
    at={at}
    style={{
      padding: "20px 34px",
      borderRadius: 14,
      background: color.panel,
      border: `1.5px solid ${color.line}`,
      ...style,
    }}
  >
    <div style={{ fontFamily: font.mono, fontSize: 40, fontWeight: 600, color: toneColor[tone] }}>{name}</div>
    <div style={{ marginTop: 10, fontFamily: font.mono, fontSize: 34, color: color.text, whiteSpace: "pre" }}>
      {example}
    </div>
    <div style={{ marginTop: 6, fontFamily: font.sans, fontSize: 29, color: color.textSoft }}>{meaning}</div>
  </Reveal>
);

/** Types recorded steps one after another, none earlier than its cue. */
export const useSessionSteps = (name: string, cues: { at: number; outputAt?: number }[]): TerminalStep[] => {
  const { session } = useCues();
  let free = 0;
  return session(name).map((run, i) => {
    const cue = cues[i];
    if (!cue) throw new Error(`Session "${name}" has more steps than cues`);
    const typeAt = Math.max(cue.at, free);
    const outputAt = Math.max(typedBy({ run, typeAt }), cue.outputAt ?? 0);
    free = outputAt + 8;
    return { run, typeAt, outputAt };
  });
};

/** Asks the viewer to stop and work on the exercise. */
export const PausePrompt = ({ at }: { at: number }) => (
  <Reveal at={at} y={0} style={{ marginTop: 60, display: "flex", alignItems: "center", gap: 26 }}>
    <div style={{ display: "flex", gap: 12 }}>
      {[0, 1].map((i) => (
        <div key={i} style={{ width: 16, height: 54, borderRadius: 4, background: color.violet }} />
      ))}
    </div>
    <span style={{ fontFamily: font.sans, fontSize: 40, color: color.text }}>Pause the video and try it</span>
  </Reveal>
);

/** Names the next episode at the end of a summary. */
export const NextUp = ({ at, title }: { at: number; title: string }) => (
  <Reveal
    at={at}
    style={{
      marginTop: 74,
      paddingTop: 34,
      borderTop: `1px solid ${color.line}`,
      fontFamily: font.sans,
      fontSize: 36,
      color: color.textSoft,
    }}
  >
    Next: <span style={{ color: color.text }}>{title}</span>
  </Reveal>
);
