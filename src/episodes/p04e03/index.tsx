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
    "code-v1": S.CodeV1,
    "code-v2": S.CodeV2,
    lines: S.Lines,
    "lines-check": S.LinesCheck,
    terminal: S.Terminal,
    "few-shot": S.FewShot,
    "mistake-vague": S.MistakeVague,
    "mistake-injection": S.MistakeInjection,
    "mistake-edit": S.MistakeEdit,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
