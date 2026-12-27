import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
  Layer,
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
      <EpisodeTitle kicker="Phase 6, episode 7" title="Multi-step research" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-one", "One"),
              left: "Until now",
              right: "One question, one search, one answer",
              tone: "neutral",
            },
            { at: at("i-real", "split"), left: "Real research", right: "Split, read, write", tone: "blue" },
            { at: at("i-plan", "report"), left: "Today", right: "A report with sources", tone: "green" },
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
          at: at("c-planner", "planner"),
          name: "Planner",
          example: "1 topic → 3 questions",
          meaning: "Splits a big question",
          tone: "blue",
        },
        {
          at: at("c-branch", "Parallel"),
          name: "Parallel branches",
          example: "Send, Send, Send",
          meaning: "Run at the same time",
          tone: "amber",
        },
        {
          at: at("c-synth", "synthesis"),
          name: "Synthesis",
          example: "3 notes → 1 report",
          meaning: "Many small results become one text",
          tone: "green",
        },
      ]}
    />
  );
};
export const Why = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("w-prompt", "six"),
          left: "All papers in one prompt",
          right: "Works with 6, not with 6,000",
          tone: "red",
        },
        {
          at: at("w-focus", "One"),
          left: "One small question",
          right: "Not much can go wrong",
          tone: "blue",
        },
        { at: at("w-check", "check"), left: "Every part on its own", right: "Can be checked", tone: "green" },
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
        {
          at: at("a-editor", "editor"),
          left: "The editor",
          right: "Planner",
          body: "Splits the topic",
          tone: "blue",
        },
        {
          at: at("a-report", "reporters"),
          left: "Three reporters",
          right: "Parallel branches",
          body: "One note each, with its source",
          tone: "amber",
        },
        {
          at: at("a-write", "article."),
          left: "The article",
          right: "Synthesis",
          body: "Only from the notes",
          tone: "green",
        },
      ]}
    />
  );
};
export const Architecture = () => {
  const { at, end } = useCues();
  const send = at("r-send", "starts");
  const join = at("r-join", "come");
  const branch = (id: string, y: number, n: number) => ({
    id,
    x: 620,
    y,
    w: 400,
    h: 130,
    title: "investigate",
    detail: `question ${n}`,
    tone: "amber" as const,
    at: send + n * 5,
    active: [[at("r-send", "Three"), end("r-send")]] as [number, number][],
  });
  return (
    <Diagram
      width={STAGE.width}
      height={510}
      nodes={[
        {
          id: "p",
          x: 0,
          y: 190,
          w: 360,
          h: 130,
          title: "make_plan",
          detail: "three questions",
          tone: "blue",
          at: at("r-plan", "planner."),
        },
        branch("b1", 0, 1),
        branch("b2", 190, 2),
        branch("b3", 380, 3),
        {
          id: "w",
          x: 1300,
          y: 190,
          w: 380,
          h: 130,
          title: "write_report",
          detail: "waits for all three",
          tone: "green",
          at: join,
        },
      ]}
      edges={[
        {
          from: "p",
          to: "b1",
          at: send + 6,
          tone: "amber",
          exit: "right",
          enter: "left",
          flow: [send + 26, end("r-send")],
        },
        {
          from: "p",
          to: "b2",
          at: send + 10,
          tone: "amber",
          exit: "right",
          enter: "left",
          flow: [send + 30, end("r-send")],
        },
        {
          from: "p",
          to: "b3",
          at: send + 14,
          tone: "amber",
          exit: "right",
          enter: "left",
          flow: [send + 34, end("r-send")],
        },
        { from: "b1", to: "w", at: join, tone: "green", exit: "right", enter: "left" },
        { from: "b2", to: "w", at: join + 4, tone: "green", exit: "right", enter: "left" },
        { from: "b3", to: "w", at: join + 8, tone: "green", exit: "right", enter: "left" },
      ]}
    />
  );
};
export const CodeParallel = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="parallel.py"
      from={9}
      to={20}
      focus={[
        { lines: [15], at: at("k-send", "Send."), tone: "amber" },
        { lines: [14, 15], at: at("k-list"), tone: "blue" },
        { lines: [18, 19, 20], at: at("k-sleep"), tone: "violet" },
      ]}
    />
  );
};
export const LinesPlan = () => {
  const { at } = useCues();
  const task = at("l-task");
  const reducer = at("l-reducer");
  return (
    <>
      <Layer at={4} until={task}>
        <Demo
          filename="research.py"
          from={36}
          to={44}
          focus={[
            { lines: [37, 38, 39], at: at("l-plan", "planner"), tone: "blue" },
            { lines: [43, 44], at: at("l-fan"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={task} until={reducer}>
        <Demo
          filename="research.py"
          from={47}
          to={51}
          focus={[
            { lines: [48, 49], at: at("l-task", "searches,"), tone: "violet" },
            { lines: [50], at: at("l-source"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={reducer}>
        <Demo
          filename="research.py"
          from={21}
          to={25}
          focus={[{ lines: [24], at: at("l-reducer", "reducer"), tone: "green" }]}
        />
      </Layer>
    </>
  );
};
export const LinesReport = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="research.py"
      from={54}
      to={63}
      focus={[
        { lines: [55], at: at("m-notes", "number"), tone: "blue" },
        { lines: [56, 57, 58, 59], at: at("m-notes", "model"), tone: "violet" },
        { lines: [60], at: at("m-cited"), tone: "amber" },
        { lines: [62], at: at("m-cited", "Only"), tone: "green" },
        { lines: [61], at: at("m-known"), tone: "red" },
      ]}
    />
  );
};
export const TerminalParallel = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={280}
      panes={[{ title: "Terminal", plays: [{ session: "parallel", at: at("t-one") }] }]}
    />
  );
};
export const TerminalResearch = () => {
  const { at } = useCues();
  const report = at("g-report");
  return (
    <>
      <Layer at={4} until={report}>
        <Terminals
          height={500}
          panes={[{ title: "Terminal", plays: [{ session: "research", step: 0, at: at("g-run") }] }]}
        />
      </Layer>
      <Layer at={report}>
        <Terminals
          height={570}
          panes={[{ title: "Terminal", plays: [{ session: "research", step: 1, at: report + 4 }] }]}
        />
      </Layer>
    </>
  );
};
export const MistakeMany = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        { at: at("x-many", "forty."), left: "Forty questions", right: "Forty requests at once", tone: "red" },
        { at: at("x-cut", "three."), left: "[:3]", right: "A limit in the code", tone: "green" },
      ]}
    />
  );
};
export const MistakeOrder = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("y-broken", "fails,"),
          left: "One branch fails",
          right: "The whole research is lost",
          tone: "red",
        },
        { at: at("y-catch", "retry"), left: "Try again", right: "RetryPolicy", tone: "blue" },
        {
          at: at("y-catch", "return"),
          left: "Still broken?",
          right: "A finding that says so",
          tone: "green",
        },
      ]}
    />
  );
};
export const MistakeBelieve = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        { at: at("z-number", "number"), left: "“… [2].”", right: "Maybe the wrong one", tone: "red" },
        {
          at: at("z-check", "check"),
          left: "Faithfulness",
          right: "Does the source support it?",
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
        { at: at("e-task", "check"), text: "Every branch checks its text" },
        { at: at("e-hint", "Where"), text: "Where does this check belong?" },
        { at: at("e-hint", "what"), text: "What happens if it fails?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};
export const Solution = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        { at: at("o-where"), left: "Inside the branch", right: "Right after the search", tone: "blue" },
        {
          at: at("o-graph", "complete"),
          left: "A node can be a graph",
          right: "search → grade → rewrite",
          tone: "violet",
        },
        { at: at("o-fail"), left: "It gives up", right: "“Nothing found” is a finding, too", tone: "green" },
      ]}
    />
  );
};
export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("u-one"), text: "Split, investigate, join" },
        { at: at("u-two"), text: "Send starts branches, a reducer brings them together" },
        { at: at("u-three"), text: "Sources come from your data, never from the model" },
      ]}
      next="Testing and evaluating agents"
      nextAt={at("u-next", "test")}
    />
  );
};
