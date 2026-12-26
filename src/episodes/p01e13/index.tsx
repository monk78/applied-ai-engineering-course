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
    shape: S.Shape,
    split: S.Split,
    fix: S.Fix,
    double: S.Double,
    lines: S.Lines,
    terminal: S.Terminal,
    "mistake-lost": S.MistakeLost,
    "mistake-shared": S.MistakeShared,
    "mistake-green": S.MistakeGreen,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
