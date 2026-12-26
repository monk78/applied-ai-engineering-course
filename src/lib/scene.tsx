import { createContext, useContext, type ReactNode } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { VIDEO } from "../theme/tokens";
import type { Demo } from "./schema";
import type { TimedScene } from "./timeline";

type SceneValue = { scene: TimedScene; demo: Demo };
const SceneContext = createContext<SceneValue | null>(null);

export const SceneProvider = ({ children, ...value }: SceneValue & { children: ReactNode }) => (
  <SceneContext.Provider value={value}>{children}</SceneContext.Provider>
);

const bare = (word: string) => word.toLowerCase().replace(/^[^\p{L}\p{N}_]+|[^\p{L}\p{N}_]+$/gu, "");

/**
 * Lets a scene time its visuals to the voice instead of to frame numbers.
 * Re-recording a line moves every visual that depends on it.
 */
export const useCues = () => {
  const value = useContext(SceneContext);
  if (!value) throw new Error("useCues must be used inside an episode scene");
  const { scene, demo } = value;

  const beat = (id: string) => {
    const found = scene.beats.find((b) => b.id === id);
    if (!found) throw new Error(`Scene "${scene.script.id}" has no beat "${id}"`);
    return found;
  };

  /** Frame at which a beat starts, or at which a word in it is spoken. */
  const at = (id: string, word?: string, occurrence = 1) => {
    const b = beat(id);
    if (!word) return b.from;
    const hits = b.words.filter((w) => bare(w.t) === bare(word));
    const hit = hits[occurrence - 1];
    if (!hit) throw new Error(`Beat "${id}" never says "${word}" (occurrence ${occurrence})`);
    return b.from + Math.round(hit.s * VIDEO.fps);
  };

  const end = (id: string) => beat(id).from + beat(id).durationInFrames;

  const file = (name: string) => {
    const content = demo.files[name];
    if (content === undefined) throw new Error(`No recorded demo file "${name}"`);
    return content.replace(/\n$/, "");
  };

  const session = (name: string) => {
    const steps = demo.sessions[name];
    if (!steps) throw new Error(`No recorded terminal session "${name}"`);
    return steps;
  };

  return { at, end, file, session, scene, demo };
};

export const ease = Easing.bezier(0.22, 1, 0.36, 1);

/** 0 before `from`, 1 after `from + duration`, eased in between. */
export const ramp = (frame: number, from: number, duration = 18) =>
  interpolate(frame, [from, from + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

export const useRamp = (from: number, duration?: number) => ramp(useCurrentFrame(), from, duration);
