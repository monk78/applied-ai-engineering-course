import type { ReactNode } from "react";
import { useCues } from "../lib/scene";
import { color, font, STAGE, toneColor, type Tone } from "../theme/tokens";
import { CodeBlock } from "./CodeBlock";
import { Reveal } from "./Reveal";
import { Terminal } from "./Terminal";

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
export const Walkthrough = ({ filename, notes }: { filename: string; notes: LineNote[] }) => {
  const { at, file, scene } = useCues();
  return (
    <div style={{ display: "flex", gap: 60 }}>
      <CodeBlock
        code={file(filename)}
        filename={filename}
        fontSize={29}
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
                {n.lines.length > 1 ? `Lines ${n.lines[0]} and ${n.lines[1]}` : `Line ${n.lines[0]}`}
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
}: {
  file: string;
  from: number;
  to: number;
  bad: number;
  sessionName: string;
  codeAt: number;
  runAt: number;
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
        <Terminal height={H - codeHeight - gap - 54} fontSize={26} steps={[{ run, typeAt: runAt }]} />
      </Reveal>
    </>
  );
};
