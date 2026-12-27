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
      <EpisodeTitle kicker="Phase 4, episode 6" title="Tool calling" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-ask", "unread."),
              left: "Which papers are unread?",
              right: "The model can't know",
              tone: "red",
            },
            {
              at: at("i-turn", "code"),
              left: "Our code knows",
              right: "So the model asks our code",
              tone: "green",
            },
            {
              at: at("i-plan", "deleted"),
              left: "And if it goes wrong?",
              right: "A deleted paper",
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
  const key = at("c-key");
  return (
    <>
      <Layer at={4} until={key}>
        <Cards
          cards={[
            {
              at: at("c-tool"),
              name: "Tool",
              example: "def find_papers(status)",
              meaning: "A function that the model may ask for",
              tone: "blue",
            },
            {
              at: at("c-schema", "describe"),
              name: "Tool schema",
              example: "name, description, parameters",
              meaning: "What the model knows about it",
              tone: "violet",
            },
            {
              at: at("c-call", "tool"),
              name: "Tool call",
              example: 'find_papers {"status": "unread"}',
              meaning: "A name and arguments, no answer yet",
              tone: "amber",
            },
          ]}
        />
      </Layer>
      <Layer at={key}>
        <Phrases
          lines={[
            { at: at("c-key", "never"), text: "The model never runs anything", tone: "red" },
            { at: at("c-key", "asks,"), text: "It asks, and our code decides", tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Why = () => {
  const { at } = useCues();
  return (
    <Rows
      split={600}
      rows={[
        { at: at("w-know", "Things"), left: "What it can't know", right: "Your library", tone: "blue" },
        { at: at("w-do", "bad"), left: "What it's bad at", right: "Counting", tone: "amber" },
        {
          at: at("w-act", "alone,"),
          left: "What it can't do alone",
          right: "Save a paper, send a message",
          tone: "violet",
        },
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
          at: at("a-chef", "note:"),
          left: "A note from the chef",
          right: "The tool call",
          body: "Two tomatoes, please",
          tone: "amber",
        },
        {
          at: at("a-waiter", "decide"),
          left: "You decide, and bring it",
          right: "Your code",
          body: "The chef never leaves the kitchen",
          tone: "green",
        },
        {
          at: at("a-list", "list"),
          left: "The list next to the door",
          right: "The tool schema",
          body: "What can be ordered",
          tone: "violet",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at, end } = useCues();
  const [ask, call, run, back, answer] = [
    at("r-ask"),
    at("r-call"),
    at("r-run"),
    at("r-back"),
    at("r-answer"),
  ];
  const node = { w: 420, h: 200, y: 10 } as const;
  return (
    <>
      <Diagram
        width={STAGE.width}
        height={260}
        nodes={[
          {
            ...node,
            id: "tool",
            x: 0,
            title: "find_papers()",
            detail: "the library",
            icon: "database",
            tone: "green",
            at: run,
            active: [[run, back]],
          },
          {
            ...node,
            id: "app",
            x: 630,
            title: "Our app",
            detail: "the loop",
            icon: "gear",
            tone: "blue",
            at: ask,
            active: [
              [ask, call],
              [back, answer],
            ],
          },
          {
            ...node,
            id: "model",
            x: 1260,
            title: "Model",
            detail: "never runs anything",
            icon: "chip",
            tone: "amber",
            at: ask + 6,
            active: [
              [call, run],
              [answer, end("r-answer")],
            ],
          },
        ]}
        edges={[
          {
            from: "app",
            to: "model",
            at: ask + 12,
            shift: -50,
            label: "question + tools",
            flow: [ask + 16, call],
          },
          {
            from: "model",
            to: "app",
            exit: "left",
            enter: "right",
            shift: 50,
            at: call + 6,
            label: "tool call",
            tone: "amber",
            flow: [call + 8, run],
          },
          {
            from: "app",
            to: "tool",
            exit: "left",
            enter: "right",
            shift: -50,
            at: run + 8,
            label: "run it",
            tone: "green",
            flow: [run + 10, back],
          },
          {
            from: "tool",
            to: "app",
            shift: 50,
            at: run + 40,
            label: "result",
            tone: "green",
            flow: [run + 44, back + 20],
          },
        ]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 300 }}>
        <Phrases
          lines={[
            { at: at("r-call", "Find"), text: "Call 1: find_papers, status unread", tone: "amber" },
            {
              at: at("r-back", "everything"),
              text: "Call 2: everything so far, plus the result",
              tone: "blue",
            },
            { at: at("r-answer", "writes"), text: "And now, the answer", tone: "green" },
          ]}
        />
      </div>
    </>
  );
};

export const CodeTool = () => {
  const { at } = useCues();
  const out = at("k-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="tools.py"
          from={9}
          to={15}
          focus={[
            { lines: [9], at: at("k-class", "class"), tone: "blue" },
            { lines: [10], at: at("k-doc"), tone: "violet" },
            { lines: [12], at: at("k-literal"), tone: "amber" },
            { lines: [15], at: at("k-tools"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals panes={[{ title: "Terminal", plays: [{ session: "schema", at: out - 40 }] }]} />
      </Layer>
    </>
  );
};

export const LinesLoop = () => {
  const { at } = useCues();
  const rest = at("l-append");
  return (
    <>
      <Layer at={4} until={rest}>
        <Demo
          filename="assistant.py"
          from={8}
          to={16}
          focus={[
            { lines: [9], at: at("l-list"), tone: "blue" },
            { lines: [11, 12, 13], at: at("l-call"), tone: "violet" },
            { lines: [15, 16], at: at("l-done"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={rest}>
        <Demo
          filename="assistant.py"
          from={10}
          to={22}
          focus={[
            { lines: [17], at: rest, tone: "amber" },
            { lines: [18, 19, 20], at: at("l-run"), tone: "blue" },
            { lines: [21], at: at("l-result"), tone: "violet" },
            { lines: [10, 22], at: at("l-limit"), tone: "red" },
          ]}
        />
      </Layer>
    </>
  );
};

export const LinesRun = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="tools.py"
      from={18}
      to={25}
      focus={[
        { lines: [18], at: at("n-check"), tone: "blue" },
        { lines: [22], at: at("n-check", "check"), tone: "violet" },
        { lines: [23, 24], at: at("n-error"), tone: "red" },
      ]}
    />
  );
};

export const Terminal = () => {
  const { at } = useCues();
  const [request, ask, two] = [at("t-request"), at("t-ask"), at("t-two")];
  return (
    <>
      <Layer at={4} until={request}>
        <Terminals panes={[{ title: "Without a tool", plays: [{ session: "without", at: 10 }] }]} />
      </Layer>
      <Layer at={request} until={ask}>
        <Terminals
          panes={[{ title: "Only the first call", plays: [{ session: "request", at: request + 6 }] }]}
        />
      </Layer>
      <Layer at={ask} until={two}>
        <Terminals panes={[{ title: "The complete loop", plays: [{ session: "ask", at: ask - 30 }] }]} />
      </Layer>
      <Layer at={two}>
        <Terminals
          panes={[
            {
              title: "The complete loop",
              plays: [
                { session: "two", at: two - 40 },
                { session: "none", at: at("t-none", "library,") - 50 },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeEmpty = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals height={360} panes={[{ title: "Terminal", plays: [{ session: "request", at: 0 }] }]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 410 }}>
        <Phrases
          lines={[
            { at: at("x-empty", "waiting"), text: "No answer yet. It's waiting for you", tone: "amber" },
            { at: at("x-fix", "tool"), text: "First look at message.tool_calls", tone: "green" },
          ]}
        />
      </div>
    </>
  );
};

export const MistakeDanger = () => {
  const { at } = useCues();
  const [note, run, fix] = [at("y-note"), at("y-run"), at("y-fix")];
  const safe = at("y-fix", "say");
  return (
    <>
      <Layer at={4} until={note}>
        <Rows
          split={560}
          mono
          rows={[
            {
              at: at("y-setup", "reads"),
              left: "read_notes",
              right: "Reads the notes of a paper",
              tone: "blue",
            },
            { at: at("y-setup", "deletes"), left: "delete_paper", right: "Deletes a paper", tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={note} until={run}>
        <Demo filename="danger_tools.py" from={4} to={16} focus={[{ lines: [4], at: note, tone: "red" }]} />
      </Layer>
      <Layer at={run} until={fix}>
        <Terminals
          height={330}
          panes={[{ title: "Terminal", plays: [{ session: "danger", at: run - 10 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 380 }}>
          <Phrases
            lines={[
              { at: at("y-run", "did"), text: "It did what the text said", tone: "red" },
              { at: at("y-name", "prompt", 1), text: "Prompt injection, with a real action", tone: "amber" },
            ]}
          />
        </div>
      </Layer>
      <Layer at={fix} until={safe}>
        <Demo
          filename="safe.py"
          from={20}
          to={26}
          focus={[{ lines: [22, 23], at: at("y-fix", "change,"), tone: "green" }]}
        />
      </Layer>
      <Layer at={safe}>
        <Terminals
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "safe", step: 0, at: safe - 110 },
                { session: "safe", step: 1, at: at("y-fix", "no,") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeMany = () => {
  const { at } = useCues();
  return (
    <Rows
      split={560}
      rows={[
        {
          at: at("z-many", "Fifty"),
          left: "50 tools, just in case",
          right: "50 schemas with every call",
          tone: "red",
        },
        {
          at: at("z-many", "harder"),
          left: "Similar tools",
          right: "Hard to choose the right one",
          tone: "amber",
        },
        {
          at: at("z-rule", "few"),
          left: "A few clear tools",
          right: "Each one does one thing",
          tone: "green",
        },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  const task = at("e-task");
  return (
    <>
      <Layer at={4} until={task}>
        <Terminals
          height={330}
          panes={[{ title: "Terminal", plays: [{ session: "guess", at: at("e-guess", "asked") - 10 }] }]}
        />
      </Layer>
      <Layer at={task}>
        <ExerciseTasks
          tasks={[
            { at: at("e-task", "second"), text: "A second tool: count the words of the open paper" },
            { at: at("e-hint", "description,"), text: "A class with a description, and no fields" },
          ]}
          pauseAt={at("e-pause")}
        />
      </Layer>
    </>
  );
};

export const Solution = () => {
  const { at } = useCues();
  const out = at("s-out");
  return (
    <>
      <Layer at={4} until={out}>
        <Demo
          filename="solution_tools.py"
          from={16}
          to={30}
          focus={[
            { lines: [16, 17], at: at("s-class", "Count"), tone: "violet" },
            { lines: [27, 28], at: at("s-run"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={out}>
        <Terminals
          height={330}
          panes={[{ title: "Terminal", plays: [{ session: "solution", at: out - 60 }] }]}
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
        { at: at("u-one"), text: "The model asks. Your code decides, and runs" },
        { at: at("u-two"), text: "Describe each tool well, and send each result back" },
        { at: at("u-three"), text: "Check the arguments, and confirm every change" },
      ]}
      next="timeouts, retries and rate limits"
      nextAt={at("u-next", "Next,")}
    />
  );
};
