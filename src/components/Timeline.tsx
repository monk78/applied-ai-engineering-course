import { useCurrentFrame } from "remotion";
import { ramp } from "../lib/scene";
import { color, font, toneColor, type Tone } from "../theme/tokens";

export type TimelineBar = {
  from: number;
  to: number;
  label?: string;
  tone: Tone;
  /** Frame at which the bar starts to grow. */
  at: number;
  /** A pause: drawn as a dashed outline. */
  wait?: boolean;
};

/** Horizontal bars on a time axis, one row per lane. For retries, traces and things that overlap. */
export const Timeline = ({
  lanes,
  max,
  ticks,
  unit = "s",
  width = 1680,
  labelWidth = 260,
  rowHeight = 96,
  growth = 18,
}: {
  lanes: { label: string; bars: TimelineBar[] }[];
  max: number;
  ticks: number[];
  unit?: string;
  width?: number;
  labelWidth?: number;
  rowHeight?: number;
  growth?: number;
}) => {
  const frame = useCurrentFrame();
  const scale = (width - labelWidth) / max;
  const first = Math.min(...lanes.flatMap((lane) => lane.bars.map((bar) => bar.at)));
  return (
    <div style={{ position: "relative", width, height: lanes.length * rowHeight + 60 }}>
      {ticks.map((tick) => (
        <div
          key={tick}
          style={{
            position: "absolute",
            left: labelWidth + tick * scale,
            top: 0,
            height: lanes.length * rowHeight,
            borderLeft: `1px solid ${color.lineSoft}`,
            opacity: ramp(frame, first - 10, 14),
          }}
        >
          <div
            style={{
              position: "absolute",
              top: lanes.length * rowHeight + 10,
              left: tick === max ? undefined : 0,
              right: tick === max ? 0 : undefined,
              fontFamily: font.mono,
              fontSize: 26,
              color: color.muted,
              whiteSpace: "nowrap",
            }}
          >
            {tick} {unit}
          </div>
        </div>
      ))}
      {lanes.map((lane, i) => (
        <div key={i} style={{ position: "absolute", left: 0, top: i * rowHeight, width, height: rowHeight }}>
          <div
            style={{
              position: "absolute",
              top: (rowHeight - 40) / 2,
              width: labelWidth - 24,
              fontFamily: font.sans,
              fontSize: 30,
              color: color.text,
              opacity: ramp(frame, Math.min(...lane.bars.map((bar) => bar.at)) - 4, 12),
            }}
          >
            {lane.label}
          </div>
          {lane.bars.map((bar, k) => {
            const grown = ramp(frame, bar.at, growth);
            const tone = toneColor[bar.tone];
            return (
              <div
                key={k}
                style={{
                  position: "absolute",
                  boxSizing: "border-box",
                  left: labelWidth + bar.from * scale,
                  width: Math.max(4, (bar.to - bar.from) * scale * grown),
                  top: 14,
                  height: rowHeight - 28,
                  borderRadius: 10,
                  opacity: grown > 0 ? 1 : 0,
                  background: bar.wait ? "transparent" : `${tone}33`,
                  border: `2px ${bar.wait ? "dashed" : "solid"} ${tone}${bar.wait ? "88" : ""}`,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 14,
                    top: 0,
                    lineHeight: `${rowHeight - 32}px`,
                    fontFamily: font.sans,
                    fontSize: 28,
                    color: bar.wait ? tone : color.text,
                    whiteSpace: "nowrap",
                    opacity: ramp(frame, bar.at + growth * 0.6, 8),
                  }}
                >
                  {bar.label}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
