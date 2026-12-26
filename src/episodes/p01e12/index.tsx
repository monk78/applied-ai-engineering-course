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
    loop: S.Loop,
    slow: S.Slow,
    coroutine: S.Coroutine,
    together: S.Together,
    lines: S.Lines,
    terminal: S.Terminal,
    "mistake-await": S.MistakeAwait,
    "mistake-blocking": S.MistakeBlocking,
    "mistake-row": S.MistakeRow,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
