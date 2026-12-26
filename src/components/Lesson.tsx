import type { CSSProperties, ReactNode } from "react";
import { useCues, useRamp } from "../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../theme/tokens";
import { CodeBlock, type FocusStep } from "./CodeBlock";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { Terminal, typedBy, type TerminalStep } from "./Terminal";
import { Definition, Mono, Points } from "./Text";

const H = STAGE.height;

/** Lines `from`..`to` of a file, 1-based and inclusive. */
export const part = (code: string, from: number, to?: number) =>
  code
    .split("\n")
    .slice(from - 1, to)
    .join("\n");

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
  title,
  notes,
  fontSize: wanted,
  from = 1,
  to,
  code,
}: {
  filename: string;
  /** Shown above the code instead of the file name. */
  title?: string;
  /** Shown instead of the demo file, for example a file that a recorded command printed. */
  code?: string;
  /** Line numbers are those of the file, also when only a part of it is shown. */
  notes: LineNote[];
  fontSize?: number;
  from?: number;
  to?: number;
}) => {
  const { at, file, scene } = useCues();
  const shown = part((code ?? file(filename)).trimEnd(), from, to);
  const lines = shown.split("\n");
  const fontSize =
    wanted ??
    Math.min(
      31,
      Math.floor((H - 60 - 102) / lines.length / 1.62),
      Math.floor((1060 - 110) / Math.max(...lines.map((line) => line.length)) / 0.6),
    );
  return (
    <div style={{ display: "flex", gap: 60 }}>
      <CodeBlock
        code={shown}
        firstLine={from}
        filename={title ?? filename}
        fontSize={fontSize}
        focus={notes.map((n) => ({ lines: n.lines.map((l) => l - from + 1), at: at(n.beat), tone: n.tone }))}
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
  fontSize = 28,
  terminalFontSize = 26,
  step = 0,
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
  fontSize?: number;
  terminalFontSize?: number;
  /** Which command of the session is played, counted from 0. */
  step?: number;
}) => {
  const { file, session } = useCues();
  const run = session(sessionName)[step]!;
  const codeHeight = 54 + 48 + (to - from + 1) * Math.round(fontSize * 1.62);
  const gap = 22;
  const code = part(file(name), from, to);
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
          fontSize={terminalFontSize}
          columns={Math.floor((STAGE.width - 60) / (terminalFontSize * 0.6))}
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
          <span
            style={{ fontFamily: font.mono, fontSize: 32, fontVariantLigatures: "none", color: color.green }}
          >
            {fix.code}
          </span>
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

/** Something being shown on the left, and the terms it introduces on the right. */
export const Explained = ({
  children,
  terms,
  width = 1080,
  gap = 44,
}: {
  children: ReactNode;
  terms: { at: number; term: string; code?: boolean; tone?: Tone; body: ReactNode }[];
  width?: number;
  gap?: number;
}) => (
  <div style={{ display: "flex", gap: 50 }}>
    <div style={{ width, flexShrink: 0 }}>{children}</div>
    <div style={{ flex: 1, paddingTop: 30, display: "flex", flexDirection: "column", gap }}>
      {terms.map((t) => (
        <Definition
          key={t.term}
          at={t.at}
          tone={t.tone}
          term={t.code ? <Mono tone={t.tone}>{t.term}</Mono> : t.term}
        >
          {t.body}
        </Definition>
      ))}
    </div>
  </div>
);

/** The lesson's exercise: numbered tasks, then a pause. */
export const ExerciseTasks = ({
  tasks,
  pauseAt,
}: {
  tasks: { at: number; text: ReactNode }[];
  pauseAt: number;
}) => (
  <div style={{ paddingTop: 20 }}>
    <Points size={42} gap={36} items={tasks} />
    <PausePrompt at={pauseAt} />
  </div>
);

/** A solution file with its recorded run beside it. */
export const SolutionRun = ({
  filename,
  focus,
  sessionName,
  runAt,
  outputAt,
  fontSize = 27,
  codeWidth = 1000,
  terminalFontSize = 24,
}: {
  filename: string;
  /** Lit lines, by line number of the file. */
  focus: FocusStep[];
  sessionName: string;
  runAt: number;
  outputAt?: number;
  fontSize?: number;
  codeWidth?: number;
  terminalFontSize?: number;
}) => {
  const { file, session } = useCues();
  const code = file(filename);
  const height = 48 + code.split("\n").length * Math.round(fontSize * 1.62);
  const run = session(sessionName)[0]!;
  return (
    <div style={{ display: "flex", gap: 30, alignItems: "flex-start" }}>
      <CodeBlock
        code={code}
        filename={filename}
        fontSize={fontSize}
        style={{ width: codeWidth }}
        focus={[{ lines: [], at: 0 }, ...focus]}
      />
      <Terminal
        height={height}
        fontSize={terminalFontSize}
        style={{ flex: 1 }}
        steps={[
          {
            run,
            typeAt: runAt,
            outputAt:
              outputAt === undefined ? undefined : Math.max(outputAt, typedBy({ run, typeAt: runAt })),
          },
        ]}
      />
    </div>
  );
};

/** What to remember, and what comes next. */
export const Recap = ({
  points,
  nextAt,
  next,
}: {
  points: { at: number; text: ReactNode }[];
  nextAt: number;
  next: string;
}) => (
  <div style={{ paddingTop: 16 }}>
    <Points size={42} gap={38} items={points} />
    <NextUp at={nextAt} title={next} />
  </div>
);

/** One input of a demo, and what the program decided about it. */
export const Outcome = ({
  title,
  detail,
  verdict,
  tone,
  at,
}: {
  title: string;
  detail: string;
  verdict: string;
  tone: Tone;
  at: number;
}) => {
  const shown = useRamp(at);
  return (
    <div
      style={{
        position: "relative",
        flex: 1,
        height: 210,
        padding: "30px 32px",
        borderRadius: 14,
        border: `2px solid ${color.line}`,
        background: color.panel,
        fontFamily: font.sans,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -2,
          borderRadius: 14,
          border: `2px solid ${toneColor[tone]}`,
          opacity: shown,
        }}
      />
      <div style={{ fontSize: 32, fontWeight: 600, color: color.text }}>{title}</div>
      <div style={{ marginTop: 10, fontFamily: font.mono, fontSize: 34, color: color.textSoft }}>
        {detail}
      </div>
      <div style={{ marginTop: 16, fontSize: 30, color: toneColor[tone], opacity: shown }}>{verdict}</div>
    </div>
  );
};

/** The opening title of an episode. */
export const EpisodeTitle = ({ kicker, title }: { kicker: string; title: string }) => (
  <Reveal at={6} duration={30} style={{ position: "absolute", left: 120, top: 130, fontFamily: font.sans }}>
    <div style={{ fontSize: 34, color: color.blue, fontWeight: 500 }}>{kicker}</div>
    <div
      style={{ marginTop: 14, fontSize: 84, fontWeight: 600, letterSpacing: "-0.035em", color: color.text }}
    >
      {title}
    </div>
  </Reveal>
);

/** One sentence, large, on an otherwise empty stage. */
export const Statement = ({
  at,
  until,
  top = 200,
  children,
}: {
  at: number;
  until?: number;
  top?: number;
  children: ReactNode;
}) => (
  <Reveal
    at={at}
    until={until}
    style={{
      position: "absolute",
      top,
      left: 0,
      right: 0,
      fontFamily: font.sans,
      fontSize: 48,
      lineHeight: 1.4,
      color: color.text,
    }}
  >
    {children}
  </Reveal>
);

export type TreeItem = { depth: number; name: string; note?: ReactNode; at: number; tone?: Tone };

/** Folders and files, indented as they are nested. A name that ends in a slash is a folder. */
export const FileTree = ({
  items,
  fontSize = 36,
  noteX = 700,
}: {
  items: TreeItem[];
  fontSize?: number;
  noteX?: number;
}) => (
  <div style={{ fontFamily: font.mono, fontSize, color: color.text }}>
    {items.map((item) => {
      const folder = item.name.endsWith("/");
      return (
        <Reveal
          key={`${item.depth}${item.name}`}
          at={item.at}
          y={8}
          style={{ position: "relative", height: fontSize * 1.9, display: "flex", alignItems: "center" }}
        >
          <div style={{ width: item.depth * fontSize * 1.6 }} />
          <Icon
            name={folder ? "folder" : "file"}
            size={fontSize * 1.1}
            color={toneColor[item.tone ?? (folder ? "violet" : "blue")]}
          />
          <span style={{ marginLeft: fontSize * 0.5 }}>{item.name}</span>
          {item.note && (
            <span
              style={{
                position: "absolute",
                left: noteX,
                fontFamily: font.sans,
                fontSize: fontSize * 0.86,
                color: color.textSoft,
              }}
            >
              {item.note}
            </span>
          )}
        </Reveal>
      );
    })}
  </div>
);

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
