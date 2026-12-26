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
    positions: S.Positions,
    loop: S.Loop,
    shared: S.Shared,
    lists: S.Lists,
    dicts: S.Dicts,
    others: S.Others,
    code: S.Library,
    lines: S.LineByLine,
    terminal: S.RunIt,
    "mistake-index": S.MistakeIndex,
    "mistake-copy": S.MistakeCopy,
    "mistake-key": S.MistakeKey,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
