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
    "code-ingest": S.CodeIngest,
    "lines-search": S.LinesSearch,
    "lines-rules": S.LinesRules,
    "lines-answer": S.LinesAnswer,
    terminal: S.Terminal,
    "mistake-exit": S.MistakeExit,
    "mistake-cite": S.MistakeCite,
    "mistake-blame": S.MistakeBlame,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
