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
      <EpisodeTitle kicker="Phase 10, episode 5" title="API, streaming and evaluation" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "commands."),
              left: "“I like to type commands”",
              right: "One person at Halden: Priya",
              tone: "amber",
            },
            {
              at: at("i-door", "API,"),
              left: "A door for everybody",
              right: "An API with a login, and live updates",
              tone: "blue",
            },
            {
              at: at("i-exam", "exam."),
              left: "An exam",
              right: "Before every change goes out",
              tone: "green",
            },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Idea = () => {
  const { at } = useCues();
  return (
    <Cards
      cards={[
        {
          at: at("c-api", "API"),
          name: "API",
          example: "FastAPI, with a token",
          meaning: "Phase 2",
          tone: "blue",
        },
        {
          at: at("c-stream", "Streaming,"),
          name: "Streaming",
          example: '{"step": "investigate"}',
          meaning: "One line for each step",
          tone: "violet",
        },
        {
          at: at("c-eval", "evaluation,"),
          name: "Evaluation",
          example: "questions with known answers",
          meaning: "Phase 5",
          tone: "green",
        },
        {
          at: at("c-new", "permissions."),
          name: "An exam for permissions",
          example: "same question, two people",
          meaning: "Two different answers",
          tone: "amber",
        },
      ]}
    />
  );
};

export const Why = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("w-tests", "check"),
          left: "The tests",
          right: "Check the code. Fast, and always right",
          tone: "blue",
        },
        {
          at: at("w-prompt", "breaks"),
          left: "One changed sentence in a prompt",
          right: "Breaks no test at all",
          tone: "red",
        },
      ]}
    />
  );
};

export const Analogy = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("a-theory", "theory:"), left: "The tests", right: "The theory", tone: "blue" },
        {
          at: at("a-theory", "real"),
          left: "The evaluation",
          right: "The real drive, with an examiner",
          tone: "green",
        },
        {
          at: at("a-both", "bus."),
          left: "Only the theory?",
          right: "Don't let them drive the bus",
          tone: "red",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at } = useCues();
  return (
    <Diagram
      width={STAGE.width}
      height={540}
      nodes={[
        {
          id: "s",
          x: 0,
          y: 40,
          w: 440,
          h: 130,
          tone: "blue",
          at: at("d-start", "first"),
          title: "POST /research",
          detail: "a new question",
        },
        {
          id: "p",
          x: 620,
          y: 40,
          w: 440,
          h: 130,
          tone: "violet",
          at: at("d-start", "plan,"),
          title: "The plan",
          detail: "and a number",
        },
        {
          id: "w",
          x: 1240,
          y: 40,
          w: 440,
          h: 130,
          tone: "amber",
          at: at("d-pause", "pause."),
          title: "Pause",
          detail: "everything is in the database",
        },
        {
          id: "a",
          x: 1240,
          y: 390,
          w: 440,
          h: 130,
          tone: "blue",
          at: at("d-approve", "second"),
          title: "POST …/approve",
          detail: "“yes, this plan”",
        },
        {
          id: "n",
          x: 620,
          y: 390,
          w: 440,
          h: 130,
          tone: "violet",
          at: at("d-lines", "note,"),
          title: "A line for each step",
          detail: "note, note, note",
        },
        {
          id: "r",
          x: 0,
          y: 390,
          w: 440,
          h: 130,
          tone: "green",
          at: at("d-lines", "report."),
          title: "The report",
          detail: "the last line",
        },
      ]}
      edges={[
        { from: "s", to: "p", at: at("d-start", "plan,"), tone: "blue" },
        { from: "p", to: "w", at: at("d-pause", "pause."), tone: "amber" },
        { from: "w", to: "a", at: at("d-approve", "second"), tone: "blue", exit: "bottom", enter: "top" },
        { from: "a", to: "n", at: at("d-lines", "note,"), tone: "violet", exit: "left", enter: "right" },
        { from: "n", to: "r", at: at("d-lines", "report."), tone: "green", exit: "left", enter: "right" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("k-team") - 8}>
        <Demo
          filename="assistant/main.py"
          from={30}
          to={37}
          focus={[
            { lines: [30, 31, 32], at: at("k-token", "token"), tone: "blue" },
            { lines: [33, 34], at: at("k-token", "wrong"), tone: "red" },
            { lines: [37], at: at("k-person", "person,"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("k-team") - 8}>
        <Demo
          filename="assistant/main.py"
          from={103}
          to={108}
          focus={[
            { lines: [104, 105], at: at("k-team", "function"), tone: "violet" },
            { lines: [106, 107], at: at("k-team", "nothing."), tone: "red" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-stream") - 8}>
        <Demo
          filename="assistant/main.py"
          from={120}
          to={125}
          focus={[
            { lines: [122], at: at("l-approve", "my"), tone: "blue" },
            { lines: [123, 124], at: at("l-approve", "open?"), tone: "amber" },
            { lines: [125], at: at("l-approve", "start."), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("l-stream") - 8} until={at("l-order")}>
        <Demo
          filename="assistant/main.py"
          from={128}
          to={137}
          focus={[
            { lines: [129, 130, 131], at: at("l-stream", "graph"), tone: "blue" },
            { lines: [134], at: at("l-stream", "pass"), tone: "violet" },
            { lines: [135, 136, 137], at: at("l-save", "save"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("l-order")}>
        <Phrases
          lines={[
            { at: at("l-order", "checks"), text: "First all the checks, then the stream", tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalApi = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-watch") - 8}>
        <Terminals
          height={480}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "api", step: 0, at: at("t-closed") },
                { session: "api", step: 1, at: at("t-closed", "running.") },
                { session: "api", step: 2, at: at("t-token") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("t-watch") - 8}>
        <Terminals
          height={600}
          panes={[{ title: "Terminal", plays: [{ session: "api", step: 3, at: at("t-watch") - 8 }] }]}
        />
      </Layer>
    </>
  );
};

export const Exam = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("x-run") - 8}>
        <Demo
          filename="evaluation/cases.json"
          from={2}
          to={13}
          focus={[
            { lines: [3, 4, 5], at: at("x-cases", "With"), tone: "green" },
            { lines: [9, 10, 11], at: at("x-cases", "Without"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={at("x-run") - 8} until={at("x-limit") - 8}>
        <Terminals
          height={420}
          panes={[{ title: "Terminal", plays: [{ session: "evaluate", step: 0, at: at("x-run") - 8 }] }]}
        />
      </Layer>
      <Layer at={at("x-limit") - 8}>
        <Demo
          filename="evaluate.py"
          from={25}
          to={29}
          focus={[
            { lines: [25], at: at("x-limit", "four"), tone: "blue" },
            { lines: [26], at: at("x-limit", "secrets."), tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Broken = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("b-change", "one")}>
        <Demo
          filename="assistant/agent.py"
          from={22}
          to={25}
          focus={[{ lines: [25], at: at("b-change", "long!"), tone: "red" }]}
        />
      </Layer>
      <Layer at={at("b-change", "one")} until={at("b-eval") - 8}>
        <Terminals
          height={330}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "broken", step: 0, at: at("b-change", "one") },
                { session: "broken", step: 1, at: at("b-tests") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("b-eval") - 8} until={at("b-tricky", "always")}>
        <Terminals
          height={420}
          panes={[{ title: "Terminal", plays: [{ session: "broken", step: 2, at: at("b-eval") - 8 }] }]}
        />
      </Layer>
      <Layer at={at("b-tricky", "always")}>
        <Phrases
          lines={[
            {
              at: at("b-tricky", "always"),
              text: "Questions with an answer, and questions without",
              tone: "amber",
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const Pipeline = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("p-where", "Because") - 8}>
        <Demo
          filename=".github/workflows/evaluate.yml"
          from={2}
          to={8}
          focus={[
            { lines: [3, 4], at: at("p-when", "runs"), tone: "blue" },
            { lines: [7], at: at("p-where", "runs"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={at("p-where", "Because") - 8}>
        <Demo
          filename=".github/workflows/evaluate.yml"
          from={9}
          to={16}
          focus={[{ lines: [16], at: at("p-where", "model,"), tone: "green" }]}
        />
      </Layer>
    </>
  );
};

export const MistakeStream = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-stream", "hundred\u201d"),
          left: "200 OK",
          right: "In a stream: it has begun",
          tone: "amber",
        },
        {
          at: at("m-stream", "isn't"),
          left: "The last line isn't a report?",
          right: "Something went wrong. Say so",
          tone: "red",
        },
      ]}
    />
  );
};

export const MistakeEasy = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("m-easy", "work."), left: "Five questions that work", right: "Too kind", tone: "red" },
        { at: at("m-easy", "complaint"), left: "Every complaint", right: "A new case", tone: "green" },
      ]}
    />
  );
};

export const MistakeHundred = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-hundred", "throw"),
          left: "Throw out the hard questions",
          right: "A beautiful number",
          tone: "red",
        },
        {
          at: at("m-hundred", "show"),
          left: "Keep them",
          right: "They show you where to work next",
          tone: "green",
        },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "forgets"), text: "Jonas forgets the number of his research" },
        { at: at("e-task", "list:"), text: "GET /research: a list of his questions, done or not" },
        { at: at("e-pause", "make"), text: "Only his own. How?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("o-run") - 8}>
        <Demo
          filename="solution/my_list.py"
          from={8}
          to={14}
          focus={[
            { lines: [14], at: at("o-code", "ask"), tone: "blue" },
            { lines: [10], at: at("o-code", "session"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("o-run") - 8}>
        <Terminals
          height={440}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "solution", step: 1, at: at("o-run") - 8 },
                { session: "solution", step: 2, at: at("o-run", "Lena") },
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
        { at: at("z-one", "calls,"), text: "Two calls, and a pause that may take days" },
        { at: at("z-two", "check"), text: "Check everything before the first line" },
        { at: at("z-three", "exam"), text: "Tests check the code, the exam checks the answers" },
      ]}
      next="Launch and review"
      nextAt={at("z-next")}
    />
  );
};
