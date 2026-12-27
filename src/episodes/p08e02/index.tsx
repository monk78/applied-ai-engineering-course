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
    idea: S.Idea,
    why: S.Why,
    analogy: S.Analogy,
    questions: S.Questions,
    architecture: S.Architecture,
    code: S.Code,
    lines: S.Lines,
    terminal: S.Terminal,
    back: S.Back,
    "mistake-solution": S.MistakeSolution,
    "mistake-one": S.MistakeOne,
    "mistake-metric": S.MistakeMetric,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
