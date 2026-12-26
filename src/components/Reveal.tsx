import type { CSSProperties, ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { ramp } from "../lib/scene";

type Props = {
  at: number;
  /** Frame at which the element leaves again. */
  until?: number;
  y?: number;
  x?: number;
  duration?: number;
  style?: CSSProperties;
  children: ReactNode;
};

/** Fades and settles its children into place at a given frame. */
export const Reveal = ({ at, until, y = 22, x = 0, duration = 20, style, children }: Props) => {
  const frame = useCurrentFrame();
  const shown = ramp(frame, at, duration);
  const gone = until === undefined ? 0 : ramp(frame, until, 12);
  return (
    <div
      style={{
        opacity: shown * (1 - gone),
        transform: `translate(${(1 - shown) * x}px, ${(1 - shown) * y - gone * 14}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
