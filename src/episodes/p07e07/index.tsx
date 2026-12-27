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
  scenes: {
    "intro": S.Todo,
    "concept": S.Todo,
    "why": S.Todo,
    "analogy": S.Todo,
    "architecture": S.Todo,
    "code": S.Todo,
    "line-by-line": S.Todo,
    "terminal": S.Todo,
    "mistakes": S.Todo,
    "exercise": S.Todo,
    "summary": S.Todo,
  },
};
