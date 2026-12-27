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
    "terminal-first": S.TerminalFirst,
    "terminal-second": S.TerminalSecond,
    "terminal-bundle": S.TerminalBundle,
    "mistake-guess": S.MistakeGuess,
    "mistake-two": S.MistakeTwo,
    "mistake-secret": S.MistakeSecret,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
