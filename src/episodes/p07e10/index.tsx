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
    "terminal-baseline": S.TerminalBaseline,
    "terminal-change": S.TerminalChange,
    lines: S.Lines,
    "terminal-votes": S.TerminalVotes,
    "terminal-fix": S.TerminalFix,
    "mistake-few": S.MistakeFew,
    "mistake-chance": S.MistakeChance,
    "mistake-thumbs": S.MistakeThumbs,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
