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
    "code-workflow": S.CodeWorkflow,
    "lines-release": S.LinesRelease,
    "lines-server": S.LinesServer,
    "terminal-first": S.TerminalFirst,
    "terminal-red": S.TerminalRed,
    "terminal-migration": S.TerminalMigration,
    "mistake-column": S.MistakeColumn,
    "mistake-latest": S.MistakeLatest,
    "mistake-slow": S.MistakeSlow,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
