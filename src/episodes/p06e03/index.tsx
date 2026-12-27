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
    "code-small": S.CodeSmall,
    "lines-build": S.LinesBuild,
    "lines-reducer": S.LinesReducer,
    "terminal-small": S.TerminalSmall,
    "lines-agent": S.LinesAgent,
    "lines-route": S.LinesRoute,
    "terminal-agent": S.TerminalAgent,
    "mistake-reducer": S.MistakeReducer,
    "mistake-change": S.MistakeChange,
    "mistake-every": S.MistakeEvery,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
