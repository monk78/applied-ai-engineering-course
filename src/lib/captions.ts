import { VIDEO } from "../theme/tokens";
import type { Word } from "./schema";
import type { TimedBeat, Timeline } from "./timeline";

export type Cue = { start: number; end: number; words: Word[] };

const MAX_CHARS = 74;

const lengthOf = (words: Word[]) => words.reduce((n, w) => n + w.t.length + 1, -1);

/** Halves a long sentence where both parts are similar in length, preferably after a comma. */
const splitToFit = (words: Word[]): Word[][] => {
  if (lengthOf(words) <= MAX_CHARS || words.length < 2) return [words];
  let best = 1;
  let bestCost = Infinity;
  for (let i = 1; i < words.length; i++) {
    const uneven = Math.abs(lengthOf(words.slice(0, i)) - lengthOf(words.slice(i)));
    const cost = uneven - (/[,:;]$/.test(words[i - 1]!.t) ? 34 : 0);
    if (cost < bestCost) [best, bestCost] = [i, cost];
  }
  return [...splitToFit(words.slice(0, best)), ...splitToFit(words.slice(best))];
};

/** Splits a beat into subtitle lines: one per sentence, or several when it is long. Seconds. */
export const cuesForBeat = (beat: TimedBeat): Cue[] => {
  const sentences: Word[][] = [[]];
  for (const word of beat.words) {
    sentences.at(-1)!.push(word);
    if (/[.?!]["”]?$/.test(word.t)) sentences.push([]);
  }
  const groups = sentences.filter((s) => s.length).flatMap(splitToFit);

  return groups.map((words, i) => {
    const next = groups[i + 1]?.[0];
    const end = words.at(-1)!.e;
    return { words, start: words[0]!.s, end: next ? Math.min(next.s, end + 0.5) : end + 0.3 };
  });
};

/** All cues of an episode, in seconds from the start of the video. */
export const cuesForEpisode = (timeline: Timeline) =>
  timeline.scenes.flatMap((scene) =>
    scene.beats.flatMap((beat) => {
      const offset = (scene.from + beat.from) / VIDEO.fps;
      return cuesForBeat(beat).map((cue) => ({
        start: cue.start + offset,
        end: cue.end + offset,
        text: cue.words.map((w) => w.t).join(" "),
      }));
    }),
  );

const stamp = (sec: number, separator: "," | ".") => {
  const ms = Math.round(sec * 1000);
  const pad = (n: number, width = 2) => String(n).padStart(width, "0");
  return `${pad(Math.floor(ms / 3_600_000))}:${pad(Math.floor(ms / 60_000) % 60)}:${pad(
    Math.floor(ms / 1000) % 60,
  )}${separator}${pad(ms % 1000, 3)}`;
};

export const toSrt = (timeline: Timeline) =>
  cuesForEpisode(timeline)
    .map((c, i) => `${i + 1}\n${stamp(c.start, ",")} --> ${stamp(c.end, ",")}\n${c.text}\n`)
    .join("\n");

export const toVtt = (timeline: Timeline) =>
  `WEBVTT\n\n${cuesForEpisode(timeline)
    .map((c) => `${stamp(c.start, ".")} --> ${stamp(c.end, ".")}\n${c.text}\n`)
    .join("\n")}`;
