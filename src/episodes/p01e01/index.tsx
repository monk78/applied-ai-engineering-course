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
    bytecode: S.Bytecode,
    code: S.FirstProgram,
    lines: S.LineByLine,
    terminal: S.RunIt,
    repl: S.Repl,
    "mistakes-list": S.MistakesList,
    "mistake-indent": S.MistakeIndent,
    "mistake-text": S.MistakeText,
    "mistake-place": S.MistakePlace,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
