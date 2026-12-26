import { AbsoluteFill, useCurrentFrame } from "remotion";
import { color } from "../theme/tokens";

/** The continuous background. It never cuts, so scenes feel like one space. */
export const Backdrop = () => {
  const t = useCurrentFrame() / 30;
  const bx = 24 + Math.sin(t / 17) * 9;
  const vx = 80 + Math.cos(t / 21) * 8;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color.bg,
        backgroundImage: [
          `radial-gradient(1100px 760px at ${bx}% ${-6 + Math.cos(t / 13) * 5}%, rgba(70,120,235,0.15), transparent 70%)`,
          `radial-gradient(1000px 800px at ${vx}% ${104 + Math.sin(t / 15) * 5}%, rgba(125,92,235,0.13), transparent 70%)`,
          "linear-gradient(180deg, #0B0D12 0%, #07080B 55%, #050609 100%)",
        ].join(","),
      }}
    />
  );
};
