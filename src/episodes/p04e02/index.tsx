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
    key: S.Key,
    why: S.Why,
    analogy: S.Analogy,
    architecture: S.Architecture,
    "code-curl": S.CodeCurl,
    "code-client": S.CodeClient,
    lines: S.Lines,
    terminal: S.Terminal,
    cost: S.Cost,
    "mistake-cut": S.MistakeCut,
    "mistake-memory": S.MistakeMemory,
    "mistake-key": S.MistakeKey,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
