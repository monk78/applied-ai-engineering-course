import { useCurrentFrame } from "remotion";
import { SECTION_LABEL } from "../lib/schema";
import type { TimedScene, Timeline } from "../lib/timeline";
import { useRamp } from "../lib/scene";
import { color, font } from "../theme/tokens";

/** Section name and heading at the top of a scene. */
export const SceneHeader = ({ scene }: { scene: TimedScene }) => {
  const label = useRamp(4, 18);
  const heading = useRamp(9, 22);
  return (
    <div style={{ position: "absolute", left: 120, top: 76, right: 120, fontFamily: font.sans }}>
      <div style={{ fontSize: 26, fontWeight: 500, color: color.blue, opacity: label }}>
        {SECTION_LABEL[scene.script.section]}
      </div>
      <div
        style={{
          marginTop: 8,
          fontSize: 58,
          fontWeight: 600,
          letterSpacing: "-0.02em",
          color: color.text,
          opacity: heading,
          transform: `translateY(${(1 - heading) * 16}px)`,
        }}
      >
        {scene.script.heading}
      </div>
    </div>
  );
};

/** One segment per section along the bottom edge, so the viewer knows where they are. */
export const ProgressRail = ({ timeline }: { timeline: Timeline }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 120, right: 120, bottom: 26, display: "flex", gap: 8 }}>
      {timeline.scenes.map((s) => {
        const done = Math.min(1, Math.max(0, (frame - s.from) / s.durationInFrames));
        return (
          <div
            key={s.script.id}
            style={{
              flex: s.durationInFrames,
              height: 4,
              borderRadius: 2,
              background: color.line,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${done * 100}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${color.blue}, ${color.violet})`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

/** Shown whenever any line has no recorded voice, so a silent draft can't pass for a finished video. */
export const DraftBanner = () => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      padding: "10px 0",
      textAlign: "center",
      background: color.amber,
      color: "#1A1405",
      fontFamily: font.sans,
      fontSize: 26,
      fontWeight: 600,
    }}
  >
    Draft: narration has not been generated, timing is estimated
  </div>
);
