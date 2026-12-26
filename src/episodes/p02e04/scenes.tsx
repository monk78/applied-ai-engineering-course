import { AbsoluteFill } from "remotion";
import {
  Browser,
  Cards,
  Chain,
  Demo,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Mono,
  Recap,
  Reveal,
  Rows,
  Terminals,
  Walkthrough,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE } from "../../theme/tokens";

const MAIN = "src/research_assistant/main.py";
const SCHEMAS = "src/research_assistant/schemas.py";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 2, episode 4" title="Request bodies with Pydantic" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          mono
          rowHeight={118}
          split={520}
          rows={[
            {
              at: at("intro-one", "stranger"),
              left: "From a stranger",
              right: '{"title": "RAG", "year": 2020}',
              tone: "green",
            },
            { at: at("intro-goal", "missing"), left: "No title", right: '{"year": 2020}', tone: "red" },
            {
              at: at("intro-goal", "soon"),
              left: "A strange year",
              right: '{"title": "RAG", "year": "soon"}',
              tone: "red",
            },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Concept = () => {
  const { at } = useCues();
  return (
    <Cards
      cards={[
        {
          at: at("c-body", "body"),
          name: "Request body",
          example: '{"title": "RAG", "authors": ["Lewis"]}',
          meaning: "The place for bigger things",
          tone: "blue",
        },
        {
          at: at("c-schema"),
          name: "Schema",
          example: "title: text, required",
          meaning: "Describes how the data must look",
          tone: "violet",
        },
        {
          at: at("c-pydantic"),
          name: "Pydantic",
          example: "class NewPaper(BaseModel)",
          meaning: "Checks, converts, and gives you a clean object",
          tone: "green",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="by_hand.py"
      focus={[
        { lines: [2, 3], at: at("w-code", "object"), tone: "amber" },
        { lines: [4, 5], at: at("w-code", "title"), tone: "amber" },
        { lines: [6, 7], at: at("w-code", "text"), tone: "amber" },
        { lines: [8, 9], at: at("w-code", "long"), tone: "amber" },
        { lines: [3, 5, 7, 9], at: at("w-more", "stop"), tone: "red" },
      ]}
    />
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      rows={[
        {
          at: at("a-form", "form"),
          left: "The empty form",
          right: "The schema",
          body: "Boxes, and some have a star",
          tone: "violet",
        },
        {
          at: at("a-check", "desk"),
          left: "The front desk",
          right: "Pydantic",
          body: "Marks every mistake, and gives it back",
          tone: "green",
        },
        {
          at: at("a-doctor", "doctor"),
          left: "The doctor",
          right: "Your function",
          body: "Never sees a broken form",
          tone: "blue",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  return (
    <Chain
      end={at("f-bad")}
      steps={[
        { at: at("f-text"), title: "Body", detail: "plain text", until: at("f-text", "read") },
        { at: at("f-text", "read"), title: "JSON", detail: "brackets and quotes", tone: "violet" },
        {
          at: at("f-model"),
          title: "Pydantic",
          detail: "field by field",
          tone: "green",
          again: [at("f-bad"), end("f-bad")],
        },
        { at: at("f-ok"), title: "add_paper(paper)", detail: "a clean object", tone: "blue" },
      ]}
      branch={{ from: 2, at: at("f-bad", "client"), title: "422", detail: "all problems at once" }}
    />
  );
};

export const Model = () => {
  const { at } = useCues();
  const play = at("d-try");
  const bad = at("d-bad");
  return (
    <>
      <Layer at={4} until={play}>
        <Demo
          filename={SCHEMAS}
          focus={[
            { lines: [4], at: at("d-code", "inherits"), tone: "violet" },
            { lines: [5, 6], at: at("d-required", "Title"), tone: "green" },
            { lines: [5], at: at("d-required", "hundred"), tone: "green" },
            { lines: [6], at: at("d-required", "year", 2), tone: "green" },
            { lines: [7], at: at("d-optional", "Pages"), tone: "blue" },
            { lines: [8], at: at("d-optional", "authors"), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={play} until={bad}>
        <Terminals
          panes={[
            {
              title: "uv run python",
              plays: [
                { session: "model", step: 0, at: play - 40 },
                { session: "model", step: 1, at: at("d-try", "give") },
                { session: "model", step: 2, at: at("d-try", "Look") },
                { session: "model", step: 3, at: at("d-try", "calculate") - 10 },
                { session: "model", step: 4, at: at("d-try", "dump") - 20 },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={bad}>
        <Terminals panes={[{ title: "uv run python", plays: [{ session: "bad", step: 1, at: bad + 4 }] }]} />
      </Layer>
    </>
  );
};

export const Endpoint = () => (
  <Walkthrough
    filename={MAIN}
    from={9}
    notes={[
      { beat: "l14", lines: [14], title: "Create something", body: "POST instead of GET.", tone: "violet" },
      {
        beat: "l15",
        lines: [15],
        title: "The model as a type",
        body: "So it comes from the body.",
        tone: "green",
      },
      { beat: "l16", lines: [16], title: "The next number", body: "Later, a database does this." },
      { beat: "l17", lines: [17], title: "Store it", body: "As a dictionary, like the others." },
      { beat: "l18", lines: [18], title: "Return it", body: "With its number.", tone: "amber" },
    ]}
  />
);

export const Terminal = () => {
  const { at } = useCues();
  const verbose = at("t-verbose");
  const errors = at("t-errors");
  const docs = at("t-docs");
  return (
    <>
      <Layer at={4} until={verbose}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "send", at: 10 },
                { session: "read", at: at("t-read") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={verbose} until={errors}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "verbose", at: verbose + 6 }] }]} />
      </Layer>
      <Layer at={errors} until={docs}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "errors", at: errors + 6 },
                { session: "nested", at: at("t-nested") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={docs}>
        <Browser
          height={650}
          pages={[{ image: "images/p02e04/docs-body.jpg", url: "http://127.0.0.1:8000/docs", at: 0 }]}
        />
      </Layer>
    </>
  );
};

export const MistakeQuotes = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        panes={[{ title: "Terminal", plays: [{ session: "quotes", at: at("m1-code", "right") - 40 }] }]}
      />
      <Reveal
        at={at("m1-error", "only")}
        style={{ marginTop: 40, fontFamily: font.mono, fontSize: 40, color: color.green }}
      >
        {'{"title": "RAG"}'}
      </Reveal>
    </>
  );
};

export const MistakeDict = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="as_dict.py"
      from={8}
      layout="stack"
      focus={[
        { lines: [9], at: at("m2-code", "dictionary"), tone: "red" },
        { lines: [10], at: at("m2-error", "store"), tone: "red" },
      ]}
      plays={[{ session: "dict", at: at("m2-code", "works") }]}
      fix={{ at: at("m2-error", "Always"), label: "Better", code: "def add_paper(paper: NewPaper):" }}
    />
  );
};

export const MistakeExtra = () => {
  const { at } = useCues();
  const fix = at("m3-error");
  return (
    <>
      <Layer at={4} until={fix}>
        <Demo
          filename="loose.py"
          from={7}
          to={9}
          layout="stack"
          focus={[{ lines: [9], at: at("m3-code", "gone"), tone: "red" }]}
          plays={[{ session: "loose", at: at("m3-code", "sends") }]}
        />
      </Layer>
      <Layer at={fix}>
        <Demo
          filename="strict.py"
          from={7}
          to={11}
          layout="stack"
          focus={[{ lines: [8], at: at("m3-error", "forbid"), tone: "green" }]}
          plays={[{ session: "strict", at: at("m3-error", "forbid") }]}
        />
      </Layer>
    </>
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        {
          at: at("e-start", "Add"),
          text: (
            <>
              An optional link: <Mono>HttpUrl</Mono>
            </>
          ),
        },
        {
          at: at("e-second"),
          text: (
            <>
              No titles made of spaces: <Mono>str_strip_whitespace</Mono>
            </>
          ),
        },
        { at: at("e-third"), text: "Send one good paper, and one with two problems" },
      ]}
      pauseAt={at("e-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const run = at("z-run");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="solution.py"
          from={7}
          focus={[
            { lines: [8], at: at("z-code", "setting"), tone: "violet" },
            { lines: [10], at: at("z-code", "length"), tone: "blue" },
            { lines: [11], at: at("z-code", "link"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "solution", at: run + 4 },
                { session: "solution", step: 1, at: at("z-run", "bad") - 20 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "Pydantic"), text: "A Pydantic model describes good data, once" },
        { at: at("sum-2"), text: "A parameter with a model as its type comes from the body" },
        { at: at("sum-3"), text: "All problems together, before your function runs" },
        {
          at: at("sum-4"),
          text: (
            <>
              Unknown fields are ignored, unless you <Mono>forbid</Mono> them
            </>
          ),
        },
      ]}
      nextAt={at("sum-next", "fix")}
      next="Responses, status codes and errors"
    />
  );
};
