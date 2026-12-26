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
    init: S.Init,
    add: S.Add,
    "lines-project": S.LinesProject,
    "lines-code": S.LinesCode,
    terminal: S.Terminal,
    "mistake-python": S.MistakePython,
    "mistake-name": S.MistakeName,
    "mistake-conflict": S.MistakeConflict,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
