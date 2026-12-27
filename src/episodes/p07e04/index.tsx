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
    "code-policy": S.CodePolicy,
    "lines-read": S.LinesRead,
    "lines-rotate": S.LinesRotate,
    "terminal-policy": S.TerminalPolicy,
    "terminal-rotate": S.TerminalRotate,
    "mistake-log": S.MistakeLog,
    "mistake-one": S.MistakeOne,
    "mistake-delete": S.MistakeDelete,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
