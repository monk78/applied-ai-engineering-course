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
    idea: S.Idea,
    why: S.Why,
    analogy: S.Analogy,
    architecture: S.Architecture,
    code: S.Code,
    lines: S.Lines,
    migrate: S.Migrate,
    "terminal-up": S.TerminalUp,
    tests: S.Tests,
    "terminal-off": S.TerminalOff,
    pipeline: S.Pipeline,
    "mistake-later": S.MistakeLater,
    "mistake-owner": S.MistakeOwner,
    "mistake-hand": S.MistakeHand,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
