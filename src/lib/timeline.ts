import { VIDEO } from "../theme/tokens";
import { parseMarkup } from "./markup";
import type { EpisodeScript, Narration, SceneScript, Word } from "./schema";

export const LEAD_IN = 24; // frames before the first word of a scene
export const TAIL = 26; // frames after the last word of a scene
export const BEAT_GAP = 13; // frames of silence between beats

export type TimedBeat = {
  id: string;
  /** Frame inside the scene at which the voice starts. */
  from: number;
  durationInFrames: number;
  audioFile: string | null;
  /** Word times in seconds from the start of the beat. */
  words: Word[];
};

export type TimedScene = {
  script: SceneScript;
  /** Frame inside the episode at which the scene starts. */
  from: number;
  durationInFrames: number;
  beats: TimedBeat[];
};

export type Timeline = {
  scenes: TimedScene[];
  durationInFrames: number;
  /** False when any beat has no recorded narration, so its length is only an estimate. */
  narrated: boolean;
};

const ESTIMATED_SEC_PER_CHAR = 0.066;

/** Used only to preview an episode in the Studio before its narration exists. */
const estimateWords = (text: string): Word[] => {
  let clock = 0;
  return parseMarkup(text).map(({ shown, spoken }) => {
    const s = clock;
    clock += (spoken.length + 1) * ESTIMATED_SEC_PER_CHAR;
    return { t: shown, s, e: clock };
  });
};

export const buildTimeline = (script: EpisodeScript, narration: Narration | null): Timeline => {
  let episodeClock = 0;
  let narrated = true;

  const scenes = script.scenes.map((scene): TimedScene => {
    let clock = LEAD_IN;
    const beats = scene.beats.map((beat): TimedBeat => {
      const recorded = narration?.beats[beat.id];
      if (!recorded) narrated = false;
      const words = recorded?.words ?? estimateWords(beat.text);
      const seconds = recorded?.durationSec ?? words.at(-1)?.e ?? 1;
      const durationInFrames = Math.ceil(seconds * VIDEO.fps);
      const from = clock;
      clock += durationInFrames + BEAT_GAP + Math.round((beat.holdSec ?? 0) * VIDEO.fps);
      return { id: beat.id, from, durationInFrames, audioFile: recorded?.file ?? null, words };
    });
    const durationInFrames = clock - BEAT_GAP + TAIL;
    const from = episodeClock;
    episodeClock += durationInFrames;
    return { script: scene, from, durationInFrames, beats };
  });

  return { scenes, durationInFrames: episodeClock, narrated };
};
