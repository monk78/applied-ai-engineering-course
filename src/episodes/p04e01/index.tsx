import type { EpisodeDefinition } from "../../components/Episode";
import { demoSchema, narrationSchema, scriptSchema } from "../../lib/schema";
import demo from "./demo.generated.json";
import narration from "./narration.generated.json";
import script from "./script.json";
import * as S from "./scenes";

export const episode: EpisodeDefinition = {
  script: scriptSchema.parse(script),
  narration: narrationSchema.nullable().parse(narration),
  demo: demoSchema.parse(demo),
  fullBleed: ["intro"],
  scenes: {
    intro: S.Intro,
    concept: S.Concept,
    training: S.Training,
    why: S.Why,
    analogy: S.Analogy,
    architecture: S.Architecture,
    "code-tokens": S.CodeTokens,
    "code-paper": S.CodePaper,
    setup: S.Setup,
    "lines-next": S.LinesNext,
    "lines-write": S.LinesWrite,
    terminal: S.Terminal,
    temperature: S.Temperature,
    "mistake-truth": S.MistakeTruth,
    "mistake-letters": S.MistakeLetters,
    "mistake-memory": S.MistakeMemory,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
