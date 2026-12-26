import { Highlight, type PrismTheme } from "prism-react-renderer";
import type { CSSProperties } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ramp } from "../lib/scene";
import { color, font, toneColor, type Tone } from "../theme/tokens";
import { Panel } from "./Panel";

const theme: PrismTheme = {
  plain: { color: color.text, backgroundColor: "transparent" },
  styles: [
    { types: ["comment"], style: { color: "#7C8498", fontStyle: "italic" } },
    { types: ["string", "triple-quoted-string", "string-interpolation"], style: { color: "#A5D6A7" } },
    { types: ["number", "boolean"], style: { color: color.amber } },
    { types: ["keyword"], style: { color: color.violet } },
    { types: ["builtin", "function", "class-name"], style: { color: color.blue } },
    { types: ["decorator"], style: { color: color.violet } },
    { types: ["operator", "punctuation"], style: { color: "#A9B1C4" } },
  ],
};

/** Types lines `from`..`to` (1-based within `code`, inclusive), starting at frame `at`. */
export type TypingStep = { from: number; to: number; at: number; duration: number };
/** From frame `at` on, these lines are lit and the others are dimmed. Empty means all lit. */
export type FocusStep = { lines: number[]; at: number; tone?: Tone };

type Props = {
  code: string;
  language?: string;
  filename?: string;
  /** Without typing steps the whole file is visible. */
  typing?: TypingStep[];
  focus?: FocusStep[];
  fontSize?: number;
  /** Number of the first line, when only part of a file is shown. */
  firstLine?: number;
  style?: CSSProperties;
};

export const CodeBlock = ({
  code,
  language = "python",
  filename,
  typing,
  focus = [],
  fontSize = 31,
  firstLine = 1,
  style,
}: Props) => {
  const frame = useCurrentFrame();
  const lines = code.split("\n");
  const lineHeight = Math.round(fontSize * 1.62);

  /** Characters of a line that have been typed so far. */
  const visibleChars = (line: number) => {
    if (!typing) return Infinity;
    const step = typing.find((s) => line >= s.from && line <= s.to);
    if (!step) return 0;
    const count = (n: number) => (lines[n - 1]?.length ?? 0) + 1;
    let before = 0;
    let total = 0;
    for (let n = step.from; n <= step.to; n++) {
      if (n < line) before += count(n);
      total += count(n);
    }
    const typed = interpolate(frame, [step.at, step.at + step.duration], [0, total], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return Math.max(0, Math.floor(typed) - before);
  };

  const index = focus.findLastIndex((f) => frame >= f.at);
  const current = focus[index];
  const previous = focus[index - 1];
  const mix = current ? ramp(frame, current.at, 14) : 0;
  const lit = (step: FocusStep | undefined, line: number) =>
    !step || step.lines.length === 0 || step.lines.includes(line) ? 1 : 0;
  const isBar = (step: FocusStep | undefined, line: number) => (step?.lines.includes(line) ? 1 : 0);

  return (
    <Panel title={filename} style={style}>
      <Highlight code={code} language={language} theme={theme}>
        {({ tokens, getTokenProps }) => (
          <div
            style={{
              padding: "24px 0",
              fontFamily: font.mono,
              fontSize,
              color: color.text,
              lineHeight: `${lineHeight}px`,
              fontVariantLigatures: "none",
            }}
          >
            {tokens.map((line, i) => {
              const n = i + 1;
              let budget = visibleChars(n);
              const typingNow = budget > 0 && budget <= (lines[i]?.length ?? 0);
              const brightness = lit(previous, n) * (1 - mix) + lit(current, n) * mix;
              const bar = isBar(previous, n) * (1 - mix) + isBar(current, n) * mix;
              const accent = toneColor[current?.tone ?? "blue"];
              return (
                <div
                  key={n}
                  style={{ position: "relative", height: lineHeight, display: "flex", whiteSpace: "pre" }}
                >
                  <div style={{ position: "absolute", inset: 0, background: accent, opacity: bar * 0.13 }} />
                  <span
                    style={{
                      width: fontSize * 2.5,
                      flex: "none",
                      textAlign: "right",
                      paddingRight: fontSize * 0.9,
                      color: bar > 0.5 ? accent : "#4C5365",
                      opacity: budget > 0 ? 1 : 0,
                    }}
                  >
                    {n + firstLine - 1}
                  </span>
                  <span style={{ opacity: 0.26 + 0.74 * brightness }}>
                    {line.map((token, key) => {
                      const content = token.empty ? "" : token.content;
                      const text = content.slice(0, Math.max(0, budget));
                      budget -= content.length;
                      if (!text) return null;
                      const { style: tokenStyle } = getTokenProps({ token });
                      return (
                        <span key={key} style={tokenStyle}>
                          {text}
                        </span>
                      );
                    })}
                  </span>
                  {typingNow ? (
                    <span style={{ width: 3, height: "70%", alignSelf: "center", background: color.blue }} />
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </Highlight>
    </Panel>
  );
};
