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
    "terminal-paper": S.TerminalPaper,
    "terminal-attack": S.TerminalAttack,
    "lines-careful": S.LinesCareful,
    "lines-plain": S.LinesPlain,
    "terminal-test": S.TerminalTest,
    "mistake-tools": S.MistakeTools,
    "mistake-trust": S.MistakeTrust,
    "mistake-prompt": S.MistakePrompt,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
