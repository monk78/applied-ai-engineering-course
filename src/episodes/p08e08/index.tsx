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
    communicate: S.Communicate,
    code: S.Code,
    "terminal-stop": S.TerminalStop,
    lines: S.Lines,
    "terminal-test": S.TerminalTest,
    review: S.Review,
    "mistake-hero": S.MistakeHero,
    "mistake-live": S.MistakeLive,
    "mistake-blame": S.MistakeBlame,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
