import type { ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { ramp } from "../lib/scene";
import { color, font, toneColor, type Tone } from "../theme/tokens";
import { Reveal } from "./Reveal";

const TONES: Tone[] = ["blue", "violet", "green", "amber"];

/** A text cut into its tokens. The number of each token appears below it. */
export const TokenStrip = ({
  tokens,
  at,
  idsAt,
  size = 40,
}: {
  tokens: { text: string; id?: number }[];
  /** Frame at which the first token appears. The others follow quickly. */
  at: number;
  idsAt?: number;
  size?: number;
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, fontFamily: font.mono }}>
      {tokens.map((token, i) => {
        const tone = toneColor[TONES[i % TONES.length]!];
        return (
          <Reveal key={i} at={at + i * 5} style={{ textAlign: "center" }}>
            <div
              style={{
                padding: "12px 18px",
                borderRadius: 10,
                fontSize: size,
                whiteSpace: "pre",
                color: color.text,
                background: `${tone}22`,
                border: `1.5px solid ${tone}88`,
              }}
            >
              {token.text.replace(/^ /, "·")}
            </div>
            {idsAt !== undefined && (
              <div
                style={{
                  marginTop: 12,
                  fontSize: size * 0.7,
                  color: tone,
                  opacity: ramp(frame, idsAt + i * 4, 14),
                }}
              >
                {token.id}
              </div>
            )}
          </Reveal>
        );
      })}
    </div>
  );
};

/** Candidates for the next token, with a bar for the probability of each. */
export const Bars = ({
  bars,
  at,
  width,
  title,
  chosen,
  rowHeight = 62,
}: {
  bars: { label: string; percent: number }[];
  at: number;
  width: number;
  title?: ReactNode;
  /** The candidate that is picked, and when. */
  chosen?: { index: number; at: number };
  rowHeight?: number;
}) => {
  const frame = useCurrentFrame();
  const labels = Math.max(...bars.map((bar) => bar.label.length)) * 20 + 30;
  const largest = Math.max(...bars.map((bar) => bar.percent));
  return (
    <Reveal at={at} style={{ width, fontFamily: font.mono }}>
      {title && (
        <div style={{ marginBottom: 20, fontFamily: font.sans, fontSize: 34, color: color.textSoft }}>
          {title}
        </div>
      )}
      {bars.map((bar, i) => {
        const picked = chosen?.index === i ? ramp(frame, chosen.at, 14) : 0;
        const grown = ramp(frame, at + 6 + i * 4, 24);
        const space = width - labels - 130;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", height: rowHeight }}>
            <div style={{ width: labels, fontSize: 32, whiteSpace: "pre", color: color.text }}>
              {bar.label}
            </div>
            <div
              style={{
                width: Math.max(6, (bar.percent / largest) * space) * grown,
                height: rowHeight * 0.56,
                borderRadius: 8,
                background: picked > 0.5 ? color.green : color.blue,
                opacity: picked > 0.5 ? 1 : 0.75,
              }}
            />
            <div style={{ marginLeft: 18, fontSize: 28, color: color.textSoft, opacity: grown }}>
              {bar.percent}%
            </div>
          </div>
        );
      })}
    </Reveal>
  );
};
