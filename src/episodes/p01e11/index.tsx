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
    order: S.Order,
    values: S.Values,
    closure: S.Closure,
    hand: S.Hand,
    lines: S.Lines,
    terminal: S.Terminal,
    argument: S.Argument,
    "mistake-result": S.MistakeResult,
    "mistake-wraps": S.MistakeWraps,
    "mistake-called": S.MistakeCalled,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
