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
      <EpisodeTitle kicker="Phase 7, episode 10" title="Evaluation in production" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "invent"),
              left: "One sentence in a prompt",
              right: "Three days later: it invents things",
              tone: "red",
            },
            {
              at: at("i-silent", "silently."),
              left: "A prompt breaks silently",
              right: "It still looks like an answer",
              tone: "amber",
            },
            {
              at: at("i-today", "gate"),
              left: "Today",
              right: "A gate, and the questions of real people",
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
          at: at("c-gate", "gate"),
          name: "Regression gate",
          example: "worse? stop",
          meaning: "Our questions, before every release",
          tone: "blue",
        },
        {
          at: at("c-online", "Online"),
          name: "Online evaluation",
          example: "thumb up, thumb down",
          meaning: "The questions of real users",
          tone: "amber",
        },
        {
          at: at("c-loop", "loop"),
          name: "Feedback loop",
          example: "bad answer → new case",
          meaning: "Connects the two",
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
      split={620}
      rows={[
        {
          at: at("w-gate", "before"),
          left: "The gate",
          right: "Only our questions, but before anybody is hurt",
          tone: "blue",
        },
        {
          at: at("w-online", "Real"),
          left: "Real users",
          right: "New questions, but it already went wrong",
          tone: "amber",
        },
        {
          at: at("w-model", "not"),
          left: "Not only prompts",
          right: "Models, sources, settings",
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
      split={620}
      rows={[
        {
          at: at("a-list", "checklist."),
          left: "Before every flight",
          right: "The same checklist, always",
          tone: "blue",
        },
        {
          at: at("a-grows", "Because"),
          left: "Why is it on the list?",
          right: "It went wrong once",
          tone: "amber",
        },
        {
          at: at("a-grows", "twice."),
          left: "The list grows",
          right: "The same accident doesn't happen twice",
          tone: "green",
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
          id: "c",
          x: 0,
          y: 60,
          w: 440,
          h: 130,
          tone: "amber",
          at: at("d-change", "change:"),
          title: "A change",
          detail: "prompt, model, setting",
        },
        {
          id: "g",
          x: 620,
          y: 60,
          w: 440,
          h: 130,
          tone: "blue",
          at: at("d-gate", "gate."),
          title: "The gate",
          detail: "our questions",
        },
        {
          id: "u",
          x: 1240,
          y: 60,
          w: 440,
          h: 130,
          tone: "green",
          at: at("d-users", "users."),
          title: "The users",
          detail: "thumb up, thumb down",
        },
        {
          id: "n",
          x: 620,
          y: 390,
          w: 440,
          h: 130,
          tone: "violet",
          at: at("d-case", "case."),
          title: "A new case",
          detail: "the question, and what's expected",
        },
      ]}
      edges={[
        { from: "c", to: "g", at: at("d-gate", "gate."), tone: "blue" },
        { from: "g", to: "u", at: at("d-users", "users."), tone: "green", label: "not worse" },
        { from: "u", to: "n", at: at("d-case", "thumb"), tone: "violet", exit: "bottom", enter: "right" },
        { from: "n", to: "g", at: at("d-case", "case."), tone: "violet", exit: "top", enter: "bottom" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("k-loop") - 8}>
        <Demo
          filename="evaluation/cases.json"
          from={1}
          to={10}
          focus={[
            { lines: [2, 3, 4, 5, 6, 7], at: at("k-cases", "words"), tone: "blue" },
            { lines: [8, 9], at: at("k-cases", "Two"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={at("k-loop") - 8}>
        <Demo
          filename="evaluation/gate.py"
          from={10}
          to={24}
          focus={[
            { lines: [11, 12, 13, 14, 15], at: at("k-loop", "asks"), tone: "blue" },
            { lines: [20, 21], at: at("k-baseline", "compares"), tone: "violet" },
            { lines: [22, 23], at: at("k-exit", "sys"), tone: "red" },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalBaseline = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={560}
      panes={[{ title: "Terminal", plays: [{ session: "save", step: 0, at: at("t-base") }] }]}
    />
  );
};

export const TerminalChange = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={at("t-change")} until={at("t-blocked") - 10}>
        <Demo filename="prompts/shorter.txt" from={1} to={2} height={240} focus={[]} />
      </Layer>
      <Layer at={at("t-blocked") - 10}>
        <Terminals
          height={560}
          panes={[{ title: "Terminal", plays: [{ session: "change", step: 1, at: at("t-blocked") - 8 }] }]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-count") - 8}>
        <Demo
          filename="assistant/models.py"
          from={25}
          to={32}
          focus={[
            { lines: [29, 30], at: at("l-vote", "question,"), tone: "blue" },
            { lines: [31], at: at("l-version", "version"), tone: "amber" },
            { lines: [32], at: at("l-vote", "good."), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("l-count") - 8}>
        <Demo
          filename="votes.py"
          from={9}
          to={16}
          focus={[
            { lines: [9, 10, 11], at: at("l-count", "counts"), tone: "blue" },
            { lines: [14, 15, 16], at: at("l-count", "bad"), tone: "red" },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalVotes = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={600}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "votes", step: 0, at: at("t-votes") },
            { session: "votes", step: 1, at: at("t-compare", "first") },
          ],
        },
      ]}
    />
  );
};

export const TerminalFix = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-why") - 8}>
        <Terminals
          height={360}
          panes={[{ title: "Terminal", plays: [{ session: "blocked", step: 0, at: at("t-now") }] }]}
        />
      </Layer>
      <Layer at={at("t-why") - 8} until={at("t-repair") - 8}>
        <Rows
          split={620}
          rows={[
            {
              at: at("t-why", "three"),
              left: "The sources",
              right: "seaborn, seaborn, seaborn",
              tone: "red",
            },
          ]}
        />
      </Layer>
      <Layer at={at("t-repair") - 8} until={at("t-green") - 8}>
        <Demo
          filename="assistant/search.py"
          from={36}
          to={42}
          height={420}
          focus={[{ lines: [39, 40], at: at("t-repair", "most"), tone: "green" }]}
        />
      </Layer>
      <Layer at={at("t-green") - 8}>
        <Terminals
          height={600}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "fix", step: 0, at: at("t-green") },
                { session: "fix", step: 1, at: at("t-green", "gate") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeFew = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-few", "delete"),
          left: "The gate is red: delete the question",
          right: "Turning off the smoke alarm",
          tone: "red",
        },
      ]}
    />
  );
};

export const MistakeChance = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-chance", "one"),
          left: "9 questions",
          right: "One bad answer is 11 percent",
          tone: "amber",
        },
        {
          at: at("m-chance", "hundred."),
          left: "50 or 100 questions",
          right: "And allow a small difference",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeThumbs = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-thumbs", "percentage."),
          left: "Only the percentage",
          right: "Most people never vote",
          tone: "red",
        },
        { at: at("m-thumbs", "Read"), left: "Read ten answers", right: "Every week", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "new"), text: "A new model, twice as fast" },
        { at: at("e-task", "three"), text: "Three steps before all users get it?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("o-gate", "gate."),
          left: "1. The gate",
          right: "The same questions, the new model",
          tone: "blue",
        },
        {
          at: at("o-part", "small"),
          left: "2. Canary release",
          right: "Five percent of the users",
          tone: "amber",
        },
        {
          at: at("o-compare", "votes"),
          left: "3. Compare the votes",
          right: "Then all of them, or none",
          tone: "green",
        },
      ]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("s-one"), text: "A prompt breaks silently, a gate is loud" },
        { at: at("s-two"), text: "Real users find the questions you'd never think of" },
        { at: at("s-three"), text: "Every bad answer becomes a new test" },
      ]}
      next="Phase 8, at the customer"
      nextAt={at("s-next", "customer.")}
    />
  );
};
