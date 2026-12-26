import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
  Mono,
  Recap,
  Rows,
  Terminals,
  Walkthrough,
} from "../../components";
import { useCues } from "../../lib/scene";
import { STAGE } from "../../theme/tokens";

const MAIN = "src/research_assistant/main.py";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 2, episode 5" title="Responses, status codes and errors" />
      <div style={{ position: "absolute", left: 120, top: 460, width: STAGE.width }}>
        <Rows
          mono
          split={420}
          rows={[
            {
              at: at("intro-one", "crashes") - 20,
              left: "/papers/99",
              right: "500 Internal Server Error",
              tone: "red",
            },
            {
              at: at("intro-one", "far"),
              left: "/papers/1",
              right: '"added_by": "ada@example.com"',
              tone: "amber",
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
          at: at("c-status"),
          name: "Status code",
          example: "201 Created",
          meaning: "How it went, in one number",
          tone: "blue",
        },
        {
          at: at("c-shape"),
          name: "Response model",
          example: "class Paper(BaseModel)",
          meaning: "Which fields the client can expect",
          tone: "green",
        },
        {
          at: at("c-error"),
          name: "Error",
          example: '{"detail": "There is no paper 99"}',
          meaning: "What went wrong, and what to do about it",
          tone: "red",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  const crash = at("w-crash");
  return (
    <>
      <Layer at={4} until={crash}>
        <Demo
          filename="before.py"
          from={8}
          layout="stack"
          focus={[{ lines: [10], at: at("w-leak", "whole"), tone: "red" }]}
          plays={[{ session: "leak", at: at("w-leak", "ask") }]}
        />
      </Layer>
      <Layer at={crash}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "crash", at: crash + 4 }] }]} />
      </Layer>
    </>
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      rows={[
        {
          at: at("a-found", "parcel"),
          left: "Your parcel",
          right: "Response model",
          body: "Not the list with everybody's names",
          tone: "green",
        },
        {
          at: at("a-missing", "Sorry"),
          left: "Nothing here for you",
          right: "404",
          body: "An honest, useful answer",
          tone: "amber",
        },
        {
          at: at("a-broken", "clerk"),
          left: "The clerk faints",
          right: "500",
          body: "Not your fault",
          tone: "red",
        },
      ]}
    />
  );
};

export const Flow = () => {
  const { at, end } = useCues();
  const node = { w: 420, h: 180 };
  const [model, out, raise, unknown] = ["f-model", "f-out", "f-raise", "f-unknown"].map((beat) =>
    at(beat),
  ) as [number, number, number, number];
  return (
    <Diagram
      width={STAGE.width}
      height={640}
      nodes={[
        {
          ...node,
          id: "fn",
          x: 0,
          y: 200,
          title: "get_paper()",
          detail: "your function",
          at: at("f-function"),
          active: [
            [at("f-function"), model],
            [raise, at("f-raise", "looks")],
          ],
        },
        {
          ...node,
          id: "model",
          x: 630,
          y: 20,
          title: "Response model",
          detail: "only the listed fields",
          tone: "green",
          at: model,
          active: [[model, out]],
        },
        {
          ...node,
          id: "out",
          x: 1260,
          y: 20,
          title: "200 or 201",
          detail: "and the clean body",
          tone: "blue",
          at: out,
          active: [[out, raise]],
        },
        {
          ...node,
          id: "handler",
          x: 630,
          y: 380,
          title: "Exception handler",
          detail: "knows this exception?",
          tone: "amber",
          at: at("f-raise", "looks"),
          active: [[at("f-raise", "looks"), end("f-unknown")]],
        },
        {
          ...node,
          id: "known",
          x: 1260,
          y: 280,
          h: 150,
          title: "404",
          detail: "yes",
          tone: "amber",
          at: at("f-raise", "writes"),
          active: [[at("f-raise", "writes"), unknown]],
        },
        {
          ...node,
          id: "unknown",
          x: 1260,
          y: 480,
          h: 150,
          title: "500",
          detail: "no",
          tone: "red",
          at: unknown,
          active: [[unknown, end("f-unknown")]],
        },
      ]}
      edges={[
        { from: "fn", to: "model", label: "return", tone: "green", at: model, flow: [model, out] },
        { from: "model", to: "out", tone: "green", at: out, flow: [out, raise] },
        { from: "fn", to: "handler", label: "raise", tone: "red", at: raise, flow: [raise, unknown] },
        {
          from: "handler",
          to: "known",
          tone: "amber",
          at: at("f-raise", "writes"),
          flow: [at("f-raise", "writes"), unknown],
        },
        { from: "handler", to: "unknown", tone: "red", at: unknown, flow: [unknown, end("f-unknown")] },
      ]}
    />
  );
};

export const Model = () => {
  const { at } = useCues();
  const use = at("m-use");
  return (
    <>
      <Layer at={4} until={use}>
        <Demo
          filename="src/research_assistant/schemas.py"
          focus={[
            { lines: [4, 5, 6], at: at("m-schema", "title"), tone: "blue" },
            { lines: [9, 10], at: at("m-schema", "same"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={use}>
        <Demo
          filename={MAIN}
          from={9}
          to={13}
          layout="stack"
          focus={[
            { lines: [9], at: at("m-use", "Response"), tone: "green" },
            { lines: [13], at: at("m-use", "whole"), tone: "amber" },
          ]}
          plays={[{ session: "clean", at: at("m-clean") - 40 }]}
        />
      </Layer>
    </>
  );
};

export const Errors = () => {
  const { at } = useCues();
  const create = at("e-create");
  const remove = at("e-delete");
  return (
    <>
      <Layer at={4} until={create}>
        <Demo
          filename={MAIN}
          from={9}
          to={13}
          layout="stack"
          focus={[{ lines: [11, 12], at: at("e-raise", "raise"), tone: "amber" }]}
          plays={[{ session: "missing", at: at("e-missing") - 20 }]}
        />
      </Layer>
      <Layer at={create} until={remove}>
        <Demo
          filename={MAIN}
          from={16}
          to={20}
          layout="stack"
          focus={[{ lines: [16], at: at("e-create", "decorator"), tone: "green" }]}
          plays={[{ session: "create", at: create + 10 }]}
        />
      </Layer>
      <Layer at={remove}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "delete", at: remove + 6 },
                { session: "again", at: at("e-delete", "again") - 20 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  const main = at("l12");
  return (
    <>
      <Layer at={4} until={main}>
        <Demo
          filename="src/research_assistant/library.py"
          focus={[
            { lines: [9, 10, 11, 12], at: at("l24", "function"), tone: "blue" },
            { lines: [4, 11], at: at("l24", "own") - 20, tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={main}>
        <Walkthrough
          filename="src/research_assistant/second.py"
          title={MAIN}
          from={11}
          to={21}
          notes={[
            {
              beat: "l12",
              lines: [11],
              title: "The handler",
              body: "For every PaperNotFound.",
              tone: "violet",
            },
            { beat: "l13", lines: [12], title: "Request and error", body: "The error knows the number." },
            {
              beat: "l14",
              lines: [13, 14],
              title: "Built by hand",
              body: "Status and content.",
              tone: "amber",
            },
            {
              beat: "l16",
              lines: [15],
              title: "Two readers",
              body: "Text for people, code for programs.",
              tone: "green",
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const which = at("t-which");
  return (
    <>
      <Layer at={4} until={which}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "handler", at: at("t-same", "Reading") },
                { session: "handler", step: 1, at: at("t-same", "deleting") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={which}>
        <Rows
          split={260}
          rows={[
            { at: at("t-which", "200,"), left: "200", right: "Here it is", tone: "green" },
            { at: at("t-which", "201,"), left: "201", right: "Created", tone: "green" },
            { at: at("t-which", "204,"), left: "204", right: "Done, nothing to show", tone: "green" },
            { at: at("t-client"), left: "404", right: "It doesn't exist", tone: "amber" },
            { at: at("t-client", "409,"), left: "409", right: "It conflicts with something", tone: "amber" },
            { at: at("t-client", "422,"), left: "422", right: "The data is wrong", tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeFine = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="fine.py"
      from={8}
      layout="stack"
      focus={[{ lines: [11], at: at("m1-code", "returns"), tone: "red" }]}
      plays={[{ session: "fine", at: at("m1-error") - 50 }]}
    />
  );
};

export const MistakePromise = () => {
  const { at } = useCues();
  const log = at("m2-error", "reason");
  return (
    <>
      <Layer at={4} until={log}>
        <Demo
          filename="broken.py"
          from={8}
          layout="stack"
          focus={[{ lines: [10], at: at("m2-code", "forgets"), tone: "red" }]}
          plays={[{ session: "broken", at: at("m2-error") - 30 }]}
        />
      </Layer>
      <Layer at={log}>
        <Terminals
          panes={[{ title: "Terminal 1: the server", plays: [{ session: "broken-log", at: log + 6 }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeChatty = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="chatty.py"
      from={6}
      layout="stack"
      focus={[
        { lines: [10], at: at("m3-code", "everything"), tone: "red" },
        { lines: [11], at: at("m3-code", "text"), tone: "red" },
      ]}
      plays={[{ session: "chatty", at: at("m3-error") - 40 }]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("x-start", "Nobody"), text: "The same paper can't be added twice" },
        {
          at: at("x-second"),
          text: (
            <>
              Same title, ignoring capital letters: <Mono>409</Mono>
            </>
          ),
        },
        {
          at: at("x-third"),
          text: (
            <>
              A new paper: <Mono>201</Mono>
            </>
          ),
        },
      ]}
      pauseAt={at("x-pause", "Pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="solution.py"
      from={9}
      layout="stack"
      focus={[
        { lines: [11], at: at("z-code", "Any"), tone: "blue" },
        { lines: [12], at: at("z-code", "raise"), tone: "amber" },
        { lines: [], at: at("z-run") },
      ]}
      plays={[
        { session: "solution", at: at("z-run") - 20 },
        { session: "solution", step: 1, at: at("z-run", "second") - 20 },
      ]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("sum-1", "status"), text: "The status code comes first. Make it honest" },
        { at: at("sum-2"), text: "A response model lists what may leave the house" },
        { at: at("sum-3"), text: "Raise errors, don't return them" },
        { at: at("sum-4"), text: "One handler: the same error, the same answer" },
      ]}
      nextAt={at("sum-next", "next")}
      next="Dependency injection"
    />
  );
};
