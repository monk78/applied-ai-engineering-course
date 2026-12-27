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
    architecture: S.Architecture,
    "code-models": S.CodeModels,
    "lines-cases": S.LinesCases,
    "lines-compare": S.LinesCompare,
    terminal: S.Terminal,
    "mistake-board": S.MistakeBoard,
    "mistake-licence": S.MistakeLicence,
    "mistake-few": S.MistakeFew,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
