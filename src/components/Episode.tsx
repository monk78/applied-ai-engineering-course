import { Audio } from "@remotion/media";
import type { ComponentType } from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import type { Demo, EpisodeScript, Narration } from "../lib/schema";
import { ramp, SceneProvider } from "../lib/scene";
import type { TimedScene, Timeline } from "../lib/timeline";
import { STAGE } from "../theme/tokens";
import { Backdrop } from "./Backdrop";
import { DraftBanner, ProgressRail, SceneHeader } from "./Chrome";
import { Subtitles } from "./Subtitles";

export type EpisodeDefinition = {
  script: EpisodeScript;
  narration: Narration | null;
  demo: Demo;
  /** One component per scene id in the script. */
  scenes: Record<string, ComponentType>;
  /** Scenes that draw their own full-screen layout, without the header and stage. */
  fullBleed?: string[];
};

const EXIT = 12;

const SceneFrame = ({
  scene,
  episode,
  isLast,
}: {
  scene: TimedScene;
  episode: EpisodeDefinition;
  isLast: boolean;
}) => {
  const frame = useCurrentFrame();
  const Scene = episode.scenes[scene.script.id];
  if (!Scene) throw new Error(`${episode.script.id}: no component for scene "${scene.script.id}"`);
  const enter = ramp(frame, 0, 16);
  const exit = isLast ? 0 : ramp(frame, scene.durationInFrames - EXIT, EXIT);
  const bleed = episode.fullBleed?.includes(scene.script.id);

  return (
    <SceneProvider scene={scene} demo={episode.demo}>
      <AbsoluteFill
        style={{
          // Code would otherwise show ">=" and "->" as single signs that nobody can type.
          fontVariantLigatures: "none",
          opacity: enter * (1 - exit),
          transform: `translateX(${(1 - enter) * 36 - exit * 36}px)`,
        }}
      >
        {bleed ? (
          <Scene />
        ) : (
          <>
            <SceneHeader scene={scene} />
            <div style={{ position: "absolute", ...STAGE }}>
              <Scene />
            </div>
          </>
        )}
      </AbsoluteFill>
      {scene.beats.map((beat) => (
        <Sequence key={beat.id} from={beat.from} name={beat.id} durationInFrames={beat.durationInFrames + 12}>
          {beat.audioFile ? (
            <Audio src={staticFile(beat.audioFile)} volume={episode.narration?.gain ?? 1} />
          ) : null}
          <Subtitles beat={beat} />
        </Sequence>
      ))}
    </SceneProvider>
  );
};

/** Plays any episode: background, scenes, voice, subtitles and progress. */
export const Episode = ({ episode, timeline }: { episode: EpisodeDefinition; timeline: Timeline }) => (
  <AbsoluteFill>
    <Backdrop />
    {timeline.scenes.map((scene, i) => (
      <Sequence
        key={scene.script.id}
        name={scene.script.id}
        from={scene.from}
        durationInFrames={scene.durationInFrames}
      >
        <SceneFrame scene={scene} episode={episode} isLast={i === timeline.scenes.length - 1} />
      </Sequence>
    ))}
    <ProgressRail timeline={timeline} />
    {timeline.narrated ? null : <DraftBanner />}
  </AbsoluteFill>
);
