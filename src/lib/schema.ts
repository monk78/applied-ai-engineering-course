import { z } from "zod";

/** The ten parts that every lesson must contain, plus the opening. Order is fixed. */
export const SECTIONS = [
  "intro",
  "concept",
  "why",
  "analogy",
  "architecture",
  "code",
  "line-by-line",
  "terminal",
  "mistakes",
  "exercise",
  "summary",
] as const;

export type Section = (typeof SECTIONS)[number];

export const SECTION_LABEL: Record<Section, string> = {
  intro: "Introduction",
  concept: "Concept",
  why: "Why it exists",
  analogy: "Analogy",
  architecture: "How it works",
  code: "Code",
  "line-by-line": "Line by line",
  terminal: "Terminal",
  mistakes: "Common mistakes",
  exercise: "Exercise",
  summary: "Summary",
};

export const beatSchema = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  /** Narration. Write {shown|spoken} where the subtitle and the voice must differ. */
  text: z.string().min(1),
  /** Extra silence after the beat, in seconds. */
  holdSec: z.number().min(0).max(20).optional(),
});

export const sceneSchema = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  section: z.enum(SECTIONS),
  heading: z.string(),
  beats: z.array(beatSchema).min(1),
});

export const scriptSchema = z.object({
  id: z.string().regex(/^p\d{2}e\d{2}$/),
  scenes: z.array(sceneSchema).min(1),
});

export const wordSchema = z.object({ t: z.string(), s: z.number(), e: z.number() });

export const narrationSchema = z.object({
  engine: z.string(),
  voice: z.string(),
  speed: z.number(),
  /** Linear gain that brings the whole episode to the target loudness. Null until it is measured. */
  gain: z.number().nullable(),
  beats: z.record(
    z.string(),
    z.object({
      hash: z.string(),
      file: z.string(),
      durationSec: z.number(),
      words: z.array(wordSchema),
    }),
  ),
});

export const demoSchema = z.object({
  python: z.string(),
  files: z.record(z.string(), z.string()),
  sessions: z.record(
    z.string(),
    z.array(
      z.object({
        kind: z.enum(["shell", "repl", "log"]),
        /** What stands before the input, when it is not the usual prompt. */
        prompt: z.string().optional(),
        input: z.string(),
        output: z.string(),
        exitCode: z.number(),
      }),
    ),
  ),
});

export type Beat = z.infer<typeof beatSchema>;
export type SceneScript = z.infer<typeof sceneSchema>;
export type EpisodeScript = z.infer<typeof scriptSchema>;
export type Narration = z.infer<typeof narrationSchema>;
export type Demo = z.infer<typeof demoSchema>;
export type Word = z.infer<typeof wordSchema>;
