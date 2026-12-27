import type { CSSProperties, ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { ramp } from "../lib/scene";
import { color, font, toneColor, type Tone } from "../theme/tokens";
import { Reveal } from "./Reveal";

/** Inline code inside prose. */
export const Mono = ({ children, tone }: { children: ReactNode; tone?: Tone }) => (
  <span
    style={{
      fontFamily: font.mono,
      fontSize: "0.9em",
      fontVariantLigatures: "none",
      color: tone ? toneColor[tone] : color.blue,
    }}
  >
    {children}
  </span>
);

/** A term and what it means, for the moment a new word is introduced. */
export const Definition = ({
  term,
  children,
  at,
  tone = "blue",
  style,
}: {
  term: ReactNode;
  children: ReactNode;
  at: number;
  tone?: Tone;
  style?: CSSProperties;
}) => (
  <Reveal at={at} style={{ fontFamily: font.sans, ...style }}>
    <div style={{ fontSize: 42, fontWeight: 600, color: toneColor[tone], marginBottom: 12 }}>{term}</div>
    <div style={{ fontSize: 32, lineHeight: 1.45, color: color.textSoft }}>{children}</div>
  </Reveal>
);

/** Statements that build up one at a time as they are said. */
export const Points = ({
  items,
  size = 38,
  gap = 34,
}: {
  items: { at: number; text: ReactNode }[];
  size?: number;
  gap?: number;
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap }}>
    {items.map((item, i) => (
      <Reveal key={i} at={item.at} y={16}>
        <div style={{ display: "flex", gap: 30, alignItems: "baseline" }}>
          <span
            style={{
              width: 34,
              flex: "none",
              fontFamily: font.mono,
              fontSize: size * 0.72,
              color: color.violet,
            }}
          >
            {i + 1}
          </span>
          <span style={{ fontFamily: font.sans, fontSize: size, lineHeight: 1.4, color: color.text }}>
            {item.text}
          </span>
        </div>
      </Reveal>
    ))}
  </div>
);

/** A word in a running text that lights up when the narrator gets to it. */
export const Mark = ({ at, tone = "green", children }: { at: number; tone?: Tone; children: ReactNode }) => {
  const lit = ramp(useCurrentFrame(), at, 14);
  const alpha = Math.round(lit * 70)
    .toString(16)
    .padStart(2, "0");
  return (
    <span style={{ background: `${toneColor[tone]}${alpha}`, borderRadius: 8, padding: "2px 8px" }}>
      {children}
    </span>
  );
};
