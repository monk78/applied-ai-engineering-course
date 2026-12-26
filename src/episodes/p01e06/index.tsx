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
    search: S.Search,
    import: S.Import,
    standard: S.Standard,
    layout: S.Layout,
    guard: S.Guard,
    code: S.Code,
    lines: S.Lines,
    terminal: S.Terminal,
    "mistake-shadow": S.MistakeShadow,
    "mistake-noisy": S.MistakeNoisy,
    "mistake-inside": S.MistakeInside,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
