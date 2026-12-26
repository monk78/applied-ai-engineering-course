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
    race: S.Race,
    analogy: S.Analogy,
    architecture: S.Architecture,
    "code-chunks": S.CodeChunks,
    "code-api": S.CodeApi,
    "lines-page": S.LinesPage,
    terminal: S.Terminal,
    browser: S.Browser,
    "mistake-error": S.MistakeError,
    "mistake-again": S.MistakeAgain,
    "mistake-form": S.MistakeForm,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
