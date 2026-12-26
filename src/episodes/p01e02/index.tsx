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
    "see-types": S.SeeTypes,
    "text-tools": S.TextTools,
    convert: S.Convert,
    code: S.CleanUp,
    lines: S.LineByLine,
    terminal: S.RunIt,
    truth: S.Truth,
    "mistake-join": S.MistakeJoin,
    "mistake-strip": S.MistakeStrip,
    "mistake-zero": S.MistakeZero,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
