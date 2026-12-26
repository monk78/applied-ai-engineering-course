import { useCurrentFrame } from "remotion";
import { cuesForBeat } from "../lib/captions";
import type { TimedBeat } from "../lib/timeline";
import { color, font, VIDEO } from "../theme/tokens";

/** Subtitles for one beat. The word being spoken is brighter than the rest. */
export const Subtitles = ({ beat }: { beat: TimedBeat }) => {
  const now = useCurrentFrame() / VIDEO.fps;
  const cue = cuesForBeat(beat).find((c) => now >= c.start - 0.04 && now < c.end);
  if (!cue) return null;
  return (
    <div
      style={{ position: "absolute", left: 0, right: 0, top: 926, display: "flex", justifyContent: "center" }}
    >
      <div
        style={{
          maxWidth: 1560,
          padding: "12px 30px",
          borderRadius: 12,
          background: "rgba(5,6,9,0.78)",
          fontFamily: font.sans,
          fontSize: 38,
          fontWeight: 500,
          lineHeight: 1.35,
          textAlign: "center",
        }}
      >
        {cue.words.map((w, i) => (
          <span key={i} style={{ color: now >= w.s - 0.04 ? color.text : "#969DAF" }}>
            {i > 0 ? " " : ""}
            {w.t}
          </span>
        ))}
      </div>
    </div>
  );
};
