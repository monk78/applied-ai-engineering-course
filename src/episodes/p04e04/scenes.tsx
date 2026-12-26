import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Phrases,
  Recap,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 4, episode 4" title="Structured output" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "sentences."),
              left: "The model writes",
              right: "Nice sentences",
              tone: "blue",
            },
            {
              at: at("i-hook", "title,"),
              left: "The database wants",
              right: "title, authors, number",
              tone: "amber",
            },
            { at: at("i-plan", "form."), left: "Today", right: "The model fills in a form", tone: "green" },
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
          at: at("c-structured"),
          name: "Structured output",
          example: "always the same fields",
          meaning: "An answer with a fixed form",
          tone: "blue",
        },
        {
          at: at("c-schema", "JSON"),
          name: "JSON Schema",
          example: '{"type": "string"}',
          meaning: "Describes the form",
          tone: "violet",
        },
        {
          at: at("c-known", "Pydantic"),
          name: "Pydantic",
          example: "class PaperFacts(BaseModel)",
          meaning: "Writes the schema for us",
          tone: "amber",
        },
        {
          at: at("c-constrained", "Tokens"),
          name: "Constrained writing",
          example: "wrong token? not allowed",
          meaning: "The server enforces the form",
          tone: "green",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={340}
        panes={[{ title: "Terminal", plays: [{ session: "loose", at: at("w-ask", "two") - 40 }] }]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 400 }}>
        <Phrases
          lines={[
            { at: at("w-keys", "look"), text: "Different fields for each paper", tone: "red" },
            { at: at("w-code", "names"), text: "Your code needs the names before", tone: "blue" },
          ]}
        />
      </div>
    </>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      rows={[
        {
          at: at("a-letter", "letter"),
          left: "A letter about yourself",
          right: "Free text",
          body: "Different every time",
          tone: "red",
        },
        {
          at: at("a-form", "form."),
          left: "A form with boxes",
          right: "A schema",
          body: "Every answer in its place",
          tone: "green",
        },
        { at: at("a-lie", "truth."), left: "Is it the truth?", right: "The form can't know", tone: "amber" },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at } = useCues();
  const [schema, tokens, json, object] = [at("r-schema"), at("r-tokens"), at("r-json"), at("r-object")];
  const node = { w: 420, h: 180, y: 20 } as const;
  const low = { ...node, y: 400 } as const;
  return (
    <Diagram
      width={STAGE.width}
      height={620}
      nodes={[
        {
          ...node,
          id: "model",
          x: 0,
          title: "Pydantic model",
          detail: "class PaperFacts",
          icon: "file",
          tone: "blue",
          at: at("r-model", "Pydantic"),
        },
        {
          ...node,
          id: "schema",
          x: 630,
          title: "JSON Schema",
          detail: "sent with the messages",
          tone: "violet",
          at: schema,
        },
        {
          ...node,
          id: "server",
          x: 1260,
          title: "Model and server",
          detail: "only tokens that fit",
          icon: "chip",
          tone: "amber",
          at: tokens,
          active: [[tokens + 20, json]],
        },
        { ...low, id: "json", x: 1260, title: "JSON", detail: "fits the schema", tone: "green", at: json },
        {
          ...low,
          id: "object",
          x: 0,
          title: "Python object",
          detail: "facts.authors",
          tone: "green",
          at: object,
        },
      ]}
      edges={[
        { from: "model", to: "schema", at: schema + 6, flow: [schema + 10, tokens] },
        { from: "schema", to: "server", at: tokens + 4, flow: [tokens + 8, json] },
        {
          from: "server",
          to: "json",
          exit: "bottom",
          enter: "top",
          at: json + 4,
          tone: "amber",
          flow: [json + 6, object],
        },
        {
          from: "json",
          to: "object",
          exit: "left",
          enter: "right",
          at: object + 6,
          label: "checked by Pydantic",
          tone: "green",
          flow: [object + 10, object + 130],
        },
      ]}
    />
  );
};

export const CodeFacts = () => {
  const { at } = useCues();
  const schema = at("f-schema");
  return (
    <>
      <Layer at={4} until={schema}>
        <Demo
          filename="facts.py"
          focus={[
            { lines: [6, 7, 8], at: at("f-class"), tone: "blue" },
            { lines: [9], at: at("f-kind"), tone: "violet" },
            { lines: [10, 11], at: at("f-lists"), tone: "amber" },
            { lines: [12], at: at("f-null"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={schema}>
        <Terminals
          panes={[{ title: "Terminal", plays: [{ session: "schema", step: 1, at: schema - 40 }] }]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="extract.py"
      from={11}
      to={23}
      focus={[
        { lines: [12], at: at("l-parse", "parse"), tone: "blue" },
        { lines: [18], at: at("l-format"), tone: "violet" },
        { lines: [20], at: at("l-max"), tone: "red" },
        { lines: [22], at: at("l-parsed", "parsed,"), tone: "green" },
      ]}
    />
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const second = at("t-second");
  return (
    <>
      <Layer at={4} until={second}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "extract", at: 8 }] }]} />
      </Layer>
      <Layer at={second}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "umap", at: second }] }]} />
      </Layer>
    </>
  );
};

export const MistakeForced = () => {
  const { at } = useCues();
  const run = at("x-invented");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="forced.py"
          from={9}
          to={16}
          focus={[{ lines: [10, 11], at: at("x-forced", "year"), tone: "red" }]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals
          height={330}
          panes={[{ title: "Terminal", plays: [{ session: "forced", at: run - 10 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 390 }}>
          <Phrases
            lines={[
              { at: at("x-invented", "year"), text: "int: the model invents a number", tone: "red" },
              { at: at("x-honest"), text: "int | None: it may say that it's missing", tone: "green" },
            ]}
          />
        </div>
      </Layer>
    </>
  );
};

export const MistakeTruth = () => {
  const { at } = useCues();
  return (
    <Rows
      split={560}
      rows={[
        { at: at("y-valid", "checks"), left: "The schema checks", right: "Fields and types", tone: "blue" },
        {
          at: at("y-valid", "facts."),
          left: "It doesn't check",
          right: "If the answer is true",
          tone: "red",
        },
        { at: at("y-rule"), left: "So", right: "Use only what the text says, then check it", tone: "green" },
      ]}
    />
  );
};

export const MistakeCut = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals height={430} panes={[{ title: "Terminal", plays: [{ session: "cut", at: 14 }] }]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 470 }}>
        <Phrases
          lines={[
            { at: at("z-error", "error,"), text: "LengthFinishReasonError", tone: "red" },
            {
              at: at("z-error", "catch"),
              text: "Catch it, and try again with a higher limit",
              tone: "green",
            },
          ]}
        />
      </div>
    </>
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "Write"), text: "A form with two fields: software and authors" },
        { at: at("e-weak"), text: "A simple prompt, without our rule, for both texts" },
        { at: at("e-check"), text: "Check in code: is every author in the text?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  const out = at("s-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="solution.py"
          from={16}
          focus={[{ lines: [26], at: at("s-check", "important"), tone: "green" }]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "solution", at: out - 24 }] }]} />
      </Layer>
    </>
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("u-one"), text: "Describe the answer with Pydantic, get an object back" },
        { at: at("u-two"), text: "Allow None, or the model will invent something" },
        { at: at("u-three"), text: "The schema checks the form. The facts are your job" },
      ]}
      next="streaming responses"
      nextAt={at("u-next")}
    />
  );
};
