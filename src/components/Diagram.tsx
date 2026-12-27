import type { ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { ramp } from "../lib/scene";
import { color, font, toneColor, type Tone } from "../theme/tokens";
import { Icon, type IconName } from "./Icon";

export type DiagramNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  detail?: string;
  icon?: IconName;
  tone?: Tone;
  at: number;
  /** Frame at which the node fades away. */
  until?: number;
  /** Frame ranges in which the node glows because it is doing the work. */
  active?: [number, number][];
};

type Side = "left" | "right" | "top" | "bottom";

export type DiagramEdge = {
  from: string;
  to: string;
  at: number;
  /** Frame at which the edge fades away. */
  until?: number;
  exit?: Side;
  enter?: Side;
  /** Moves both ends along their side, so that two edges between the same nodes don't overlap. */
  shift?: number;
  label?: string;
  tone?: Tone;
  dashed?: boolean;
  /** Frame range in which data visibly travels along the edge. */
  flow?: [number, number];
};

type Point = { x: number; y: number };

const anchor = (n: DiagramNode, side: Side, shift: number): Point =>
  ({
    left: { x: n.x, y: n.y + n.h / 2 + shift },
    right: { x: n.x + n.w, y: n.y + n.h / 2 + shift },
    top: { x: n.x + n.w / 2 + shift, y: n.y },
    bottom: { x: n.x + n.w / 2 + shift, y: n.y + n.h },
  })[side];

const push = (p: Point, side: Side, by: number): Point =>
  ({
    left: { x: p.x - by, y: p.y },
    right: { x: p.x + by, y: p.y },
    top: { x: p.x, y: p.y - by },
    bottom: { x: p.x, y: p.y + by },
  })[side];

const cubic = (a: Point, b: Point, c: Point, d: Point, t: number): Point => {
  const u = 1 - t;
  const f = (k: "x" | "y") => u ** 3 * a[k] + 3 * u ** 2 * t * b[k] + 3 * u * t ** 2 * c[k] + t ** 3 * d[k];
  return { x: f("x"), y: f("y") };
};

const PACKET_FRAMES = 40;

type Props = {
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  children?: ReactNode;
};

/** An architecture diagram that builds itself in step with the narration. */
export const Diagram = ({ width, height, nodes, edges, children }: Props) => {
  const frame = useCurrentFrame();
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const node = (id: string) => {
    const found = byId.get(id);
    if (!found) throw new Error(`Diagram edge refers to unknown node "${id}"`);
    return found;
  };

  return (
    <div style={{ position: "relative", width, height }}>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {edges.map((edge) => {
          const { exit = "right", enter = "left", shift = 0 } = edge;
          const a = anchor(node(edge.from), exit, shift);
          const d = push(anchor(node(edge.to), enter, shift), enter, 12);
          const reach = Math.max(24, Math.hypot(d.x - a.x, d.y - a.y) * 0.38);
          const b = push(a, exit, reach);
          const c = push(d, enter, reach);
          const drawn = ramp(frame, edge.at, 22);
          if (drawn === 0) return null;
          const stroke = toneColor[edge.tone ?? "blue"];
          const id = `${edge.from}-${edge.to}-${shift}`;
          const angle = { left: 0, right: 180, top: 90, bottom: 270 }[enter];
          const middle = cubic(a, b, c, d, 0.5);
          const flat = [exit, enter].every((side) => side === "left" || side === "right");
          const [flowFrom, flowTo] = edge.flow ?? [Infinity, Infinity];
          const path = `M${a.x} ${a.y} C${b.x} ${b.y} ${c.x} ${c.y} ${d.x} ${d.y}`;
          return (
            <g key={id} opacity={edge.until === undefined ? 1 : 1 - ramp(frame, edge.until, 12)}>
              <defs>
                <mask
                  id={`mask-${id}`}
                  maskUnits="userSpaceOnUse"
                  x={-50}
                  y={-50}
                  width={width + 100}
                  height={height + 100}
                >
                  <path
                    d={path}
                    pathLength={1}
                    fill="none"
                    stroke="#fff"
                    strokeWidth={14}
                    strokeDasharray={1}
                    strokeDashoffset={1 - drawn}
                  />
                </mask>
              </defs>
              <path
                d={path}
                mask={`url(#mask-${id})`}
                fill="none"
                stroke={stroke}
                strokeOpacity={0.6}
                strokeWidth={2.5}
                strokeDasharray={edge.dashed ? "9 9" : undefined}
              />
              <path
                d="M0 0 L-13 -7 L-13 7 Z"
                fill={stroke}
                opacity={ramp(frame, edge.at + 14, 8)}
                transform={`translate(${d.x + (enter === "left" ? 8 : enter === "right" ? -8 : 0)} ${d.y + (enter === "top" ? 8 : enter === "bottom" ? -8 : 0)}) rotate(${angle})`}
              />
              {frame >= flowFrom && frame <= flowTo
                ? (Math.hypot(d.x - a.x, d.y - a.y) < 160 ? [0] : [0, 0.5]).map((phase) => {
                    const t = ((frame - flowFrom) / PACKET_FRAMES + phase) % 1;
                    const p = cubic(a, b, c, d, t);
                    return (
                      <g key={phase} opacity={Math.sin(t * Math.PI) * ramp(frame, flowFrom, 10)}>
                        <circle cx={p.x} cy={p.y} r={13} fill={stroke} opacity={0.2} />
                        <circle cx={p.x} cy={p.y} r={5.5} fill={stroke} />
                      </g>
                    );
                  })
                : null}
              {edge.label ? (
                <text
                  x={middle.x}
                  // Beside a flat line there's room above it. A curve would cross the text, so the text interrupts it.
                  y={flat ? middle.y - 20 : middle.y + 8}
                  textAnchor="middle"
                  fill={color.textSoft}
                  stroke={flat ? undefined : color.bg}
                  strokeWidth={flat ? undefined : 16}
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  fontFamily={font.sans}
                  fontSize={24}
                  opacity={ramp(frame, edge.at + 10)}
                >
                  {edge.label}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
      {nodes.map((n) => {
        const shown = ramp(frame, n.at, 20);
        const active = (n.active ?? []).reduce(
          (max, [from, to]) => Math.max(max, ramp(frame, from, 12) * (1 - ramp(frame, to, 14))),
          0,
        );
        const accent = toneColor[n.tone ?? "blue"];
        return (
          <div
            key={n.id}
            style={{
              position: "absolute",
              left: n.x,
              top: n.y,
              width: n.w,
              height: n.h,
              opacity: shown * (n.until === undefined ? 1 : 1 - ramp(frame, n.until, 12)),
              transform: `translateY(${(1 - shown) * 18}px)`,
              borderRadius: 14,
              background: color.panel,
              border: `1.5px solid ${color.line}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 10,
              padding: "0 18px",
              fontFamily: font.sans,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: -1.5,
                borderRadius: 14,
                border: `2px solid ${accent}`,
                boxShadow: `0 0 46px ${accent}55, inset 0 0 40px ${accent}18`,
                opacity: active,
              }}
            />
            {n.icon ? <Icon name={n.icon} color={accent} size={50} /> : null}
            <div style={{ fontSize: 31, fontWeight: 600, color: color.text, lineHeight: 1.15 }}>
              {n.title}
            </div>
            {n.detail ? (
              <div style={{ fontSize: 26, color: color.textSoft, lineHeight: 1.3 }}>{n.detail}</div>
            ) : null}
          </div>
        );
      })}
      {children}
    </div>
  );
};
