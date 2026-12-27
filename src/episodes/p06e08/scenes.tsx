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
      <EpisodeTitle kicker="Phase 6, episode 8" title="Testing and evaluating agents" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={700}
          rowHeight={118}
          rows={[
            {
              at: at("i-hard", "another"),
              left: "Takes its own way",
              right: "How do you test that?",
              tone: "amber",
            },
            { at: at("i-answer", "sounds"), left: "“Sounds right”", right: "Dangerous", tone: "red" },
            {
              at: at("i-plan", "Fast"),
              left: "Today",
              right: "Fast tests, and an evaluation",
              tone: "green",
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
          at: at("c-path", "trajectory"),
          name: "Trajectory",
          example: "search → read → answer",
          meaning: "The path of an agent",
          tone: "blue",
        },
        {
          at: at("c-eval", "Trajectory"),
          name: "Trajectory evaluation",
          example: "path == expected?",
          meaning: "Check the path, not only the answer",
          tone: "green",
        },
        {
          at: at("c-record", "recorded"),
          name: "Recorded response",
          example: "repair.json",
          meaning: "A real reply, played back in a test",
          tone: "violet",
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
        { at: at("w-know", "correct."), left: "The answer", right: "Correct", tone: "green" },
        { at: at("w-know", "never"), left: "The path", right: "It never searched", tone: "red" },
        { at: at("w-luck", "luck."), left: "Together", right: "Luck", tone: "amber" },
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
        { at: at("a-exam", "result"), left: "The right number", right: "Not enough", tone: "amber" },
        { at: at("a-copy", "copied"), left: "Copied, or guessed", right: "You can't see it", tone: "red" },
        { at: at("a-work", "steps."), left: "Show your work", right: "The path", tone: "green" },
      ]}
    />
  );
};
export const Architecture = () => {
  const { at, end } = useCues();
  const real = at("r-eval", "everything");
  return (
    <Diagram
      width={STAGE.width}
      height={530}
      nodes={[
        {
          id: "a",
          x: 650,
          y: 200,
          w: 380,
          h: 130,
          title: "Agent",
          detail: "loop, limits, errors",
          tone: "violet",
          at: at("r-agent", "agent."),
          active: [[at("r-code"), end("r-code")]],
        },
        {
          id: "m",
          x: 0,
          y: 200,
          w: 340,
          h: 130,
          title: "Model",
          tone: "blue",
          at: at("r-agent", "model,"),
          active: [[real, end("r-eval")]],
        },
        {
          id: "t",
          x: 1340,
          y: 200,
          w: 340,
          h: 130,
          title: "Tools",
          tone: "blue",
          at: at("r-agent", "tools."),
          active: [[real, end("r-eval")]],
        },
        {
          id: "r",
          x: 0,
          y: 400,
          w: 340,
          h: 130,
          title: "Recording",
          detail: "repair.json",
          tone: "green",
          at: at("r-test", "recording,"),
        },
        {
          id: "f",
          x: 1340,
          y: 400,
          w: 340,
          h: 130,
          title: "Fake tool",
          detail: "three lines",
          tone: "green",
          at: at("r-test", "fakes."),
        },
      ]}
      edges={[
        { from: "a", to: "m", at: at("r-agent", "model,"), tone: "blue", exit: "left", enter: "right" },
        { from: "a", to: "t", at: at("r-agent", "tools."), tone: "blue" },
        {
          from: "a",
          to: "r",
          at: at("r-test", "recording,"),
          tone: "green",
          exit: "bottom",
          enter: "right",
          shift: -60,
          dashed: true,
        },
        {
          from: "a",
          to: "f",
          at: at("r-test", "fakes."),
          tone: "green",
          exit: "bottom",
          enter: "left",
          shift: 60,
          dashed: true,
        },
      ]}
    />
  );
};
export const CodeAgent = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="agent.py"
      from={27}
      to={40}
      focus={[
        { lines: [27], at: at("k-inject"), tone: "blue" },
        { lines: [37], at: at("k-path"), tone: "green" },
        { lines: [40], at: at("k-path", "result"), tone: "green" },
      ]}
    />
  );
};
export const LinesRecord = () => {
  const { at } = useCues();
  const replay = at("l-replay");
  return (
    <>
      <Layer at={4} until={replay}>
        <Demo
          filename="record.py"
          from={13}
          to={21}
          focus={[
            { lines: [14, 15, 16], at: at("l-record", "asks"), tone: "blue" },
            { lines: [19, 20], at: at("l-record", "file."), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={replay}>
        <Demo
          filename="test_agent.py"
          from={9}
          to={24}
          focus={[
            { lines: [9, 10, 11], at: replay + 4, tone: "violet" },
            { lines: [17, 18, 19], at: at("l-tool"), tone: "amber" },
            { lines: [21], at: at("l-assert"), tone: "blue" },
            { lines: [23, 24], at: at("l-assert", "First"), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};
export const TerminalTest = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={600}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "record", at: at("t-record") },
            { session: "test", at: at("t-test") },
          ],
        },
      ]}
    />
  );
};
export const CodeEvaluate = () => {
  const { at } = useCues();
  const run = at("e-run");
  return (
    <>
      <Layer at={4} until={run}>
        <Demo
          filename="evaluate.py"
          from={3}
          to={17}
          focus={[
            { lines: [4, 5, 6, 7], at: at("e-cases", "expect."), tone: "blue" },
            { lines: [8], at: at("e-cases", "last"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={run}>
        <Terminals
          height={360}
          panes={[{ title: "Terminal", plays: [{ session: "evaluate", at: run + 4 }] }]}
        />
        <div style={{ position: "absolute", left: 0, right: 0, top: 400 }}>
          <Phrases
            lines={[
              { at: at("e-learn", "Pingouin"), text: "Pingouin: right, by luck", tone: "amber" },
              { at: at("e-learn", "wrong."), text: "seaborn: wrong", tone: "red" },
            ]}
          />
        </div>
      </Layer>
    </>
  );
};
export const MistakeExact = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("x-exact", "two"),
          left: "Two searches instead of one",
          right: "Suddenly an error",
          tone: "red",
        },
        {
          at: at("x-loose", "This"),
          left: "This tool must be there",
          right: "That one must not",
          tone: "green",
        },
      ]}
    />
  );
};
export const MistakeLive = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("y-live", "slow,"),
          left: "The real model in every test",
          right: "Slow, expensive, sometimes red",
          tone: "red",
        },
        { at: at("y-split", "Recorded"), left: "Recorded tests", right: "With every change", tone: "green" },
        {
          at: at("y-split", "evaluation"),
          left: "The evaluation",
          right: "New prompt, tools, or model",
          tone: "blue",
        },
      ]}
    />
  );
};
export const MistakeOld = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("z-old", "green."),
          left: "New prompt, old recording",
          right: "Green, but not true",
          tone: "red",
        },
        {
          at: at("z-new", "record"),
          left: "The model sees something new",
          right: "Record again",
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
        { at: at("u-task", "must"), text: "Tools that must be used" },
        { at: at("u-task", "not"), text: "Tools that must not be used" },
        { at: at("u-hint", "compare"), text: "Hint: compare sets" },
      ]}
      pauseAt={at("u-pause")}
    />
  );
};
export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="compare.py"
      from={1}
      to={7}
      focus={[
        { lines: [3], at: at("o-need"), tone: "green" },
        { lines: [3], at: at("o-not"), tone: "red" },
        { lines: [6, 7], at: at("o-both"), tone: "blue" },
      ]}
    />
  );
};
export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("v-one"), text: "Recorded replies test your code, fast" },
        { at: at("v-two"), text: "An evaluation checks the path of the real agent" },
        { at: at("v-end", "agent"), text: "Phase 6: loop, graph, memory, human, tests" },
      ]}
      next="Packaging with Docker"
      nextAt={at("v-next", "Docker.")}
    />
  );
};
