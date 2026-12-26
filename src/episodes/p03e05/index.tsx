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
    title: S.Title,
    driver: S.Driver,
    orm: S.Orm,
    analogy: S.Analogy,
    engine: S.Engine,
    code: S.Code,
    lines: S.Lines,
    sql: S.Sql,
    use: S.Use,
    "mistake-inject": S.MistakeInject,
    "mistake-column": S.MistakeColumn,
    "mistake-late": S.MistakeLate,
    exercise: S.Exercise,
    solution: S.Solution,
    summary: S.Summary,
  },
};
