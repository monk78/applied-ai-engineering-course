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
    code: S.Code,
    same: S.Same,
    lines: S.Lines,
    use: S.Use,
    "mistake-n": S.MistakeN,
    "mistake-forgot": S.MistakeForgot,
    "mistake-late": S.MistakeLate,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
