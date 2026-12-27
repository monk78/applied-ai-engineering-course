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
      <EpisodeTitle kicker="Phase 9, episode 6" title="Governance and rollout" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "twelve"),
              left: "One email to 80 people",
              right: "By Friday, 12 have tried it",
              tone: "red",
            },
            {
              at: at("i-tech", "start"),
              left: "The technology was good",
              right: "The start wasn't",
              tone: "amber",
            },
            {
              at: at("i-today", "wave"),
              left: "Today",
              right: "Who decides what, and wave by wave",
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
          at: at("c-governance", "Governance"),
          name: "Model governance",
          example: "which model, for what?",
          meaning: "And who has said yes?",
          tone: "blue",
        },
        {
          at: at("c-rollout", "rollout"),
          name: "Staged rollout",
          example: "8 → 25 → 80",
          meaning: "Look before you go on",
          tone: "green",
        },
        {
          at: at("c-change", "change"),
          name: "Change management",
          example: "a reason, help, an open ear",
          meaning: "The part with the people",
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
        { at: at("w-many", "eight"), left: "8 people", right: "Tell you what's wrong", tone: "green" },
        { at: at("w-many", "Eighty"), left: "80 people", right: "Tell each other", tone: "red" },
        {
          at: at("w-who", "decides,"),
          left: "Nobody knows who decides",
          right: "Everybody waits for everybody",
          tone: "amber",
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
          at: at("a-friends", "friends"),
          left: "An evening with friends",
          right: "The soup is cold, and it costs nothing",
          tone: "blue",
        },
        {
          at: at("a-street", "neighbors"),
          left: "Then the neighbors",
          right: "And only then the sign on the street",
          tone: "violet",
        },
        {
          at: at("a-chef", "chef"),
          left: "One chef",
          right: "“Today, we open.” Or: “Not yet.”",
          tone: "amber",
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
          id: "f",
          x: 0,
          y: 60,
          w: 420,
          h: 130,
          tone: "blue",
          at: at("d-friends", "lab,"),
          title: "Wave 1: friends",
          detail: "the sleep lab, 8 people",
        },
        {
          id: "o",
          x: 630,
          y: 60,
          w: 420,
          h: 130,
          tone: "violet",
          at: at("d-floor", "floor,"),
          title: "Wave 2: one floor",
          detail: "25 people",
        },
        {
          id: "a",
          x: 1260,
          y: 60,
          w: 420,
          h: 130,
          tone: "green",
          at: at("d-all", "everybody."),
          title: "Wave 3: everybody",
          detail: "80 people",
        },
        {
          id: "g",
          x: 630,
          y: 380,
          w: 420,
          h: 130,
          tone: "amber",
          at: at("d-gate", "gate."),
          title: "The gate",
          detail: "do they use it? good answers? incidents?",
        },
      ]}
      edges={[
        { from: "f", to: "o", at: at("d-floor"), tone: "neutral" },
        { from: "o", to: "a", at: at("d-all"), tone: "neutral" },
        { from: "f", to: "g", at: at("d-gate", "gate."), tone: "amber", exit: "bottom", enter: "left" },
        { from: "a", to: "g", at: at("d-gate", "gate."), tone: "amber", exit: "bottom", enter: "right" },
        { from: "o", to: "g", at: at("d-gate", "gate."), tone: "amber", exit: "bottom", enter: "top" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="models.toml"
      from={1}
      to={8}
      focus={[
        { lines: [1, 2], at: at("k-entry", "entry"), tone: "blue" },
        { lines: [3], at: at("k-for", "for?"), tone: "green" },
        { lines: [4], at: at("k-for", "never"), tone: "red" },
        { lines: [5, 6, 7], at: at("k-score", "evaluation?"), tone: "violet" },
        { lines: [8], at: at("k-review", "date"), tone: "amber" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="main.py"
      from={10}
      to={19}
      focus={[
        { lines: [11], at: at("l-find", "reads"), tone: "blue" },
        { lines: [12], at: at("l-find", "itself,"), tone: "blue" },
        { lines: [13, 14], at: at("l-stop", "list?"), tone: "red" },
        { lines: [15, 16], at: at("l-old", "date"), tone: "amber" },
      ]}
    />
  );
};

export const TerminalStart = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={440}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "start", step: 0, at: at("t-ok") },
            { session: "start", step: 1, at: at("t-new", "quickly.") },
            { session: "start", step: 2, at: at("t-old") },
          ],
        },
      ]}
    />
  );
};

export const Waves = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("r-access") - 8}>
        <Demo
          filename="rollout.toml"
          from={1}
          to={13}
          focus={[
            { lines: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], at: at("r-plan", "teams"), tone: "blue" },
            { lines: [1], at: at("r-plan", "line"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={at("r-access") - 8}>
        <Terminals
          height={300}
          panes={[{ title: "Terminal", plays: [{ session: "access", step: 0, at: at("r-access", "back") }] }]}
        />
      </Layer>
    </>
  );
};

export const TerminalGate = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("g-why") - 8}>
        <Terminals
          height={300}
          panes={[{ title: "Terminal", plays: [{ session: "third", step: 0, at: at("g-numbers") }] }]}
        />
      </Layer>
      <Layer at={at("g-why") - 8} until={at("g-again") - 8}>
        <Rows
          split={620}
          rows={[
            {
              at: at("g-why", "should"),
              left: "“What should I ask it?”",
              right: "Nobody has shown them",
              tone: "amber",
            },
            {
              at: at("g-why", "boss"),
              left: "“My boss can read my questions”",
              right: "Nobody has told them",
              tone: "red",
            },
            {
              at: at("g-help", "Twenty"),
              left: "20 minutes with each team",
              right: "With their own questions",
              tone: "blue",
            },
            {
              at: at("g-lena", "Lena,"),
              left: "Lena, at the next desk",
              right: "Helps the others",
              tone: "green",
            },
          ]}
        />
      </Layer>
      <Layer at={at("g-again") - 8}>
        <Terminals
          height={330}
          panes={[{ title: "Terminal", plays: [{ session: "gate", step: 0, at: at("g-again") - 8 }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeOrder = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-order", "has"),
          left: "“Everybody has to use it”",
          right: "People click, but don't use it",
          tone: "red",
        },
        { at: at("m-order", "saves"), left: "It really saves time", right: "No order needed", tone: "green" },
      ]}
    />
  );
};

export const MistakeFear = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-fear", "job."),
          left: "“Will it take my job?”",
          right: "They talk about it, with or without you",
          tone: "red",
        },
        {
          at: at("m-fear", "clearly:"),
          left: "The boss says it clearly",
          right: "What it's for, and what it's not for",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeEnd = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-end", "finished."),
          left: "“Project finished”",
          right: "Models, papers and uses change",
          tone: "red",
        },
        {
          at: at("m-end", "list,"),
          left: "Every month",
          right: "Look at the list, and at the numbers",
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
        { at: at("e-task", "wrong"), text: "A wrong number is in a report" },
        { at: at("e-task", "customer."), text: "The report went to a customer" },
        { at: at("e-task", "hour,"), text: "The first hour? The first week?" },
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
          at: at("o-hour", "audit"),
          left: "The first hour",
          right: "Look in the audit log, one person decides",
          tone: "red",
        },
        {
          at: at("o-tell", "everybody,"),
          left: "The same day",
          right: "Tell everybody, honestly",
          tone: "amber",
        },
        {
          at: at("o-week", "case"),
          left: "The first week",
          right: "A new case for the evaluation",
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
        { at: at("z-one", "decide"), text: "Governance: who may decide what, and until when?" },
        { at: at("z-two", "waves,"), text: "Roll out in waves, and look before you go on" },
        { at: at("z-three", "ask."), text: "If nobody uses it: go there, and ask" },
      ]}
      next="Phase 10: the final project"
      nextAt={at("z-next")}
    />
  );
};
