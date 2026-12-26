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
    call: S.Call,
    scope: S.Scope,
    defaults: S.Defaults,
    code: S.Code,
    use: S.Use,
    "lines-define": S.LinesDefine,
    "lines-use": S.LinesUse,
    terminal: S.Terminal,
    "mistake-return": S.MistakeReturn,
    "mistake-default": S.MistakeDefault,
    "mistake-call": S.MistakeCall,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
