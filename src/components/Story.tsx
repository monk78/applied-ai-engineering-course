import type { ReactNode } from "react";
import { color, font, STAGE, toneColor, type Tone } from "../theme/tokens";
import { Diagram } from "./Diagram";
import { Reveal } from "./Reveal";

/** A picture from everyday life on the left, what it stands for on the right. For analogies and short comparisons. */
export const Rows = ({
  rows,
  split = 660,
  mono = false,
  rowHeight = 170,
}: {
  rows: { at: number; left: ReactNode; right: ReactNode; body?: ReactNode; tone: Tone }[];
  /** Width of the left column. */
  split?: number;
  /** Shows the right column in the code font. */
  mono?: boolean;
  /** Smaller when there is less space, such as below the title of an episode. */
  rowHeight?: number;
}) => {
  const gap = rows.length > 4 ? 16 : 26;
  const height = Math.min(rowHeight, Math.floor((STAGE.height - 30 - gap * (rows.length - 1)) / rows.length));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap, paddingTop: 10 }}>
      {rows.map((row, i) => (
        <Reveal
          key={i}
          at={row.at}
          style={{
            display: "flex",
            alignItems: "center",
            height,
            padding: "0 44px",
            borderRadius: 14,
            background: color.panel,
            border: `1.5px solid ${color.line}`,
            borderLeft: `6px solid ${toneColor[row.tone]}`,
            fontFamily: font.sans,
          }}
        >
          <div style={{ width: split, paddingRight: 30, fontSize: 40, fontWeight: 600, color: color.text }}>
            {row.left}
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: mono ? 34 : 38,
                fontFamily: mono ? font.mono : font.sans,
                color: toneColor[row.tone],
              }}
            >
              {row.right}
            </div>
            {row.body && <div style={{ marginTop: 8, fontSize: 32, color: color.textSoft }}>{row.body}</div>}
          </div>
        </Reveal>
      ))}
    </div>
  );
};

/**
 * Steps from left to right, each one lit while it is spoken about.
 * `back` draws the way home below the arrows. `branch` leaves one of the steps downwards.
 */
export const Chain = ({
  steps,
  end,
  back = [],
  branch,
  labels = {},
  children,
}: {
  steps: {
    at: number;
    until?: number;
    title: string;
    detail?: string;
    tone?: Tone;
    again?: [number, number];
  }[];
  end: number;
  back?: { from: number; at: number; label?: string; tone?: Tone }[];
  branch?: { from: number; at: number; title: string; detail?: string; tone?: Tone };
  /** Text above the arrow that leads to a step, by the index of that step. */
  labels?: Record<number, string>;
  children?: ReactNode;
}) => {
  const n = steps.length;
  const gap = n > 4 ? 70 : 110;
  const w = (STAGE.width - gap * (n - 1)) / n;
  const y = branch ? 30 : 70;
  const shift = back.length ? 46 : 0;
  return (
    <>
      <Diagram
        width={STAGE.width}
        height={branch ? 600 : 340}
        nodes={[
          ...steps.map((step, i) => ({
            id: `s${i}`,
            x: i * (w + gap),
            y,
            w,
            h: 200,
            title: step.title,
            detail: step.detail,
            tone: step.tone,
            at: step.at,
            active: [
              [step.at, step.until ?? steps[i + 1]?.at ?? end] as [number, number],
              ...(step.again ? [step.again] : []),
            ],
          })),
          ...(branch
            ? [
                {
                  id: "branch",
                  x: branch.from * (w + gap),
                  y: 380,
                  w,
                  h: 190,
                  title: branch.title,
                  detail: branch.detail,
                  tone: branch.tone ?? ("red" as Tone),
                  at: branch.at,
                  active: [[branch.at, end] as [number, number]],
                },
              ]
            : []),
        ]}
        edges={[
          ...steps.slice(1).map((step, i) => ({
            from: `s${i}`,
            to: `s${i + 1}`,
            exit: "right" as const,
            enter: "left" as const,
            shift: -shift,
            tone: step.tone,
            label: labels[i + 1],
            at: step.at,
            flow: [step.at, step.until ?? steps[i + 2]?.at ?? end] as [number, number],
          })),
          ...back.map((edge) => ({
            from: `s${edge.from}`,
            to: `s${edge.from - 1}`,
            exit: "left" as const,
            enter: "right" as const,
            shift,
            tone: edge.tone ?? ("green" as Tone),
            label: edge.label,
            at: edge.at,
            flow: [edge.at, end] as [number, number],
          })),
          ...(branch
            ? [
                {
                  from: `s${branch.from}`,
                  to: "branch",
                  exit: "bottom" as const,
                  enter: "top" as const,
                  tone: branch.tone ?? ("red" as Tone),
                  at: branch.at,
                  flow: [branch.at, end] as [number, number],
                },
              ]
            : []),
        ]}
      />
      {children}
    </>
  );
};

/** One or a few big sentences. */
export const Phrases = ({
  lines,
  size = 50,
}: {
  lines: { at: number; text: ReactNode; tone?: Tone }[];
  size?: number;
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 34, paddingTop: 40 }}>
    {lines.map((line, i) => (
      <Reveal
        key={i}
        at={line.at}
        style={{
          fontFamily: font.sans,
          fontSize: size,
          lineHeight: 1.35,
          color: line.tone ? toneColor[line.tone] : color.text,
        }}
      >
        {line.text}
      </Reveal>
    ))}
  </div>
);
