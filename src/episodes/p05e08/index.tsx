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
    "code-job": S.CodeJob,
    "lines-claim": S.LinesClaim,
    "lines-run": S.LinesRun,
    "lines-again": S.LinesAgain,
    terminal: S.Terminal,
    "terminal-resume": S.TerminalResume,
    upload: S.Upload,
    "mistake-mark": S.MistakeMark,
    "mistake-forever": S.MistakeForever,
    "mistake-time": S.MistakeTime,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
