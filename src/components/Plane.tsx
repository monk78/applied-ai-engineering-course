import { useCurrentFrame } from "remotion";
import { ramp } from "../lib/scene";
import { color, font, toneColor, type Tone } from "../theme/tokens";

export type PlanePoint = {
  /** Position from 0 to 1. The origin is at the bottom left. */
  x: number;
  y: number;
  label: string;
  tone: Tone;
  at: number;
  /** Draws an arrow from the origin to the point. */
  arrow?: boolean;
  /** Where the label goes, for points that are close together. */
  side?: "right" | "left" | "top" | "bottom";
};

/** A flat map of texts: what means something similar is close together. */
export const Plane = ({
  width,
  height,
  points,
  links = [],
  grid = 8,
  origin = { x: 0, y: 0 },
}: {
  width: number;
  height: number;
  points: PlanePoint[];
  /** Lines between two points, for example to show a distance. */
  links?: { from: number; to: number; at: number; tone: Tone; label?: string }[];
  grid?: number;
  /** Where arrows start. */
  origin?: { x: number; y: number };
}) => {
  const frame = useCurrentFrame();
  const px = (x: number) => x * width;
  const py = (y: number) => (1 - y) * height;
  return (
    <div style={{ position: "relative", width, height }}>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {Array.from({ length: grid + 1 }, (_, i) => (
          <g key={i} stroke={color.lineSoft} strokeWidth={1}>
            <line x1={(i / grid) * width} y1={0} x2={(i / grid) * width} y2={height} />
            <line x1={0} y1={(i / grid) * height} x2={width} y2={(i / grid) * height} />
          </g>
        ))}
        <path
          d={`M ${px(origin.x)} 0 V ${height} M 0 ${py(origin.y)} H ${width}`}
          stroke={color.line}
          strokeWidth={3}
          fill="none"
        />
        {links.map((link, i) => {
          const a = points[link.from]!;
          const b = points[link.to]!;
          const grown = ramp(frame, link.at, 18);
          return (
            <line
              key={i}
              x1={px(a.x)}
              y1={py(a.y)}
              x2={px(a.x + (b.x - a.x) * grown)}
              y2={py(a.y + (b.y - a.y) * grown)}
              stroke={toneColor[link.tone]}
              strokeWidth={3}
              strokeDasharray="10 8"
              opacity={grown > 0 ? 1 : 0}
            />
          );
        })}
        {points.map((point, i) => {
          const grown = ramp(frame, point.at, 20);
          if (grown === 0) return null;
          const tone = toneColor[point.tone];
          const [x, y] = [px(point.x), py(point.y)];
          return (
            <g key={i}>
              {point.arrow && (
                <line
                  x1={px(origin.x)}
                  y1={py(origin.y)}
                  x2={px(origin.x) + (x - px(origin.x)) * grown}
                  y2={py(origin.y) + (y - py(origin.y)) * grown}
                  stroke={tone}
                  strokeWidth={5}
                />
              )}
              <circle cx={x} cy={y} r={22 * grown} fill={tone} opacity={0.18} />
              <circle cx={x} cy={y} r={10 * grown} fill={tone} />
            </g>
          );
        })}
      </svg>
      {points.map((point, i) => {
        const side = point.side ?? "right";
        const shift = {
          right: "translate(26px, -50%)",
          left: "translate(calc(-100% - 26px), -50%)",
          top: "translate(-50%, calc(-100% - 20px))",
          bottom: "translate(-50%, 20px)",
        }[side];
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: px(point.x),
              top: py(point.y),
              transform: shift,
              fontFamily: font.sans,
              fontSize: 28,
              color: color.text,
              whiteSpace: "nowrap",
              opacity: ramp(frame, point.at + 6, 14),
            }}
          >
            {point.label}
          </div>
        );
      })}
      {links.map(
        (link, i) =>
          link.label && (
            <div
              key={i}
              style={{
                position: "absolute",
                left: px((points[link.from]!.x + points[link.to]!.x) / 2),
                top: py((points[link.from]!.y + points[link.to]!.y) / 2),
                transform: "translate(14px, -120%)",
                fontFamily: font.mono,
                fontSize: 26,
                color: toneColor[link.tone],
                opacity: ramp(frame, link.at + 10, 12),
              }}
            >
              {link.label}
            </div>
          ),
      )}
    </div>
  );
};
