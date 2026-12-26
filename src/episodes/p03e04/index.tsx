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
    why: S.Why,
    analogy: S.Analogy,
    flow: S.Flow,
    half: S.Half,
    isolation: S.Isolation,
    lines: S.Lines,
    terminal: S.Terminal,
    "mistake-open": S.MistakeOpen,
    "mistake-many": S.MistakeMany,
    "mistake-lower": S.MistakeLower,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
