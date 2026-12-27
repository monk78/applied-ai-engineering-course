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
      <EpisodeTitle kicker="Phase 10, episode 1" title="Requirements and architecture" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "six"),
              left: "Six episodes",
              right: "From an empty folder to version 1.0",
              tone: "blue",
            },
            {
              at: at("i-first", "page"),
              left: "We begin with",
              right: "A page of text, and a few numbers",
              tone: "green",
            },
            {
              at: at("i-today", "what"),
              left: "Today",
              right: "What, how, and why like this?",
              tone: "violet",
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
          at: at("c-requirement", "requirement"),
          name: "Requirement",
          example: "10 minutes, not 98",
          meaning: "How we notice that it's done",
          tone: "blue",
        },
        {
          at: at("c-architecture", "architecture"),
          name: "Architecture",
          example: "which parts? who talks to whom?",
          meaning: "The few big decisions",
          tone: "violet",
        },
        {
          at: at("c-adr", "record."),
          name: "Architecture decision record",
          example: "one page",
          meaning: "What, why, and at what price?",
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
          at: at("w-year", "colleague."),
          left: "In a year: “Why like this?”",
          right: "Nobody remembers",
          tone: "red",
        },
        {
          at: at("w-now", "page,"),
          left: "Today",
          right: "If you can explain it on one page, you've understood it",
          tone: "green",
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
          at: at("a-log", "storm"),
          left: "“Storm from the west”",
          right: "“So we go around the island”",
          tone: "blue",
        },
        { at: at("a-log", "costs"), left: "The price", right: "One day", tone: "amber" },
        { at: at("a-later", "good"), left: "Later", right: "Everybody can see why", tone: "green" },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at } = useCues();
  return (
    <Diagram
      width={STAGE.width}
      height={560}
      nodes={[
        {
          id: "p",
          x: 0,
          y: 40,
          w: 400,
          h: 130,
          tone: "neutral",
          at: at("d-people", "People"),
          title: "People",
          detail: "sign in at their company",
        },
        {
          id: "n",
          x: 640,
          y: 40,
          w: 400,
          h: 130,
          tone: "blue",
          at: at("d-people", "Nginx"),
          title: "Nginx",
          detail: "HTTPS",
        },
        {
          id: "a",
          x: 1280,
          y: 40,
          w: 400,
          h: 130,
          tone: "blue",
          at: at("d-people", "API."),
          title: "API",
          detail: "FastAPI, and the agent",
        },
        {
          id: "d",
          x: 640,
          y: 400,
          w: 400,
          h: 130,
          tone: "amber",
          at: at("d-db", "database."),
          title: "PostgreSQL",
          detail: "papers, vectors, jobs, permissions, audit",
        },
        {
          id: "w",
          x: 0,
          y: 400,
          w: 400,
          h: 130,
          tone: "green",
          at: at("d-worker", "worker"),
          title: "Worker",
          detail: "reads new papers",
        },
        {
          id: "m",
          x: 1280,
          y: 400,
          w: 400,
          h: 130,
          tone: "violet",
          at: at("d-model", "model"),
          title: "Language model",
          detail: "an open one, in the building",
        },
      ]}
      edges={[
        { from: "p", to: "n", at: at("d-people", "Nginx"), tone: "neutral" },
        { from: "n", to: "a", at: at("d-people", "API."), tone: "neutral" },
        { from: "a", to: "d", at: at("d-db", "database."), tone: "amber", exit: "bottom", enter: "right" },
        { from: "w", to: "d", at: at("d-worker", "reads"), tone: "green" },
        { from: "a", to: "m", at: at("d-model", "runs"), tone: "violet", exit: "bottom", enter: "top" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="docs/requirements.md"
      from={1}
      to={9}
      focus={[
        { lines: [3], at: at("k-ten", "ten"), tone: "blue" },
        { lines: [4, 5, 6], at: at("k-source", "sentence"), tone: "green" },
        { lines: [9], at: at("k-not", "not"), tone: "amber" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-others") - 8}>
        <Demo
          filename="docs/decisions/0001-one-database.md"
          from={1}
          to={9}
          focus={[
            { lines: [5, 6], at: at("l-situation", "situation:"), tone: "blue" },
            { lines: [8, 9], at: at("l-decision", "one"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("l-others") - 8}>
        <Demo
          filename="docs/decisions/0001-one-database.md"
          from={11}
          to={19}
          focus={[
            { lines: [11, 12, 13], at: at("l-others", "special"), tone: "violet" },
            { lines: [15, 16], at: at("l-price", "price."), tone: "red" },
            { lines: [18, 19], at: at("l-again", "look"), tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Numbers = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="main.py"
      from={1}
      to={10}
      focus={[
        { lines: [2, 3, 4, 5], at: at("n-input", "Eighty"), tone: "blue" },
        { lines: [6], at: at("n-model", "forty"), tone: "violet" },
        { lines: [8, 9], at: at("n-busy", "third"), tone: "amber" },
      ]}
    />
  );
};

export const TerminalNumbers = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-model", "fit!")}>
        <Terminals
          height={400}
          panes={[{ title: "Terminal", plays: [{ session: "numbers", step: 0, at: at("t-db") }] }]}
        />
      </Layer>
      <Layer at={at("t-model", "fit!")}>
        <Phrases
          lines={[{ at: at("t-model", "fit!"), text: "1.2 hours of work, in one hour", tone: "red" }]}
        />
      </Layer>
    </>
  );
};

export const TerminalDecisions = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={560}
      panes={[{ title: "Terminal", plays: [{ session: "decisions", step: 0, at: at("p-list") }] }]}
    />
  );
};

export const MistakeTech = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-tech", "use"),
          left: "“Let's use this new database!”",
          right: "And then you look for a reason",
          tone: "red",
        },
        {
          at: at("m-tech", "requirements."),
          left: "The requirements first",
          right: "The boring solution often wins",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeBig = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-big", "million"),
          left: "Built for a million users",
          right: "There are eighty",
          tone: "red",
        },
        {
          at: at("m-big", "today,"),
          left: "Built for today",
          right: "Know the number when it's not enough",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeDead = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-dead", "rewrites"),
          left: "The old page is rewritten",
          right: "The history is gone",
          tone: "red",
        },
        {
          at: at("m-dead", "new"),
          left: "A new page",
          right: "On the old one: “replaced by number 7”",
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
        { at: at("e-task", "busy"), text: "1.2 hours of work in one busy hour" },
        { at: at("e-task", "three"), text: "Find three ways out" },
        { at: at("e-task", "price?"), text: "What's the price of each one?" },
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
          at: at("o-same", "two"),
          left: "2 or 3 tasks at the same time",
          right: "Cheap, but each one is slower",
          tone: "green",
        },
        {
          at: at("o-card", "card."),
          left: "Another graphics card",
          right: "Fast, but it costs money",
          tone: "amber",
        },
        {
          at: at("o-card", "smaller"),
          left: "A smaller model for simple steps",
          right: "Check the quality again",
          tone: "violet",
        },
        { at: at("o-later", "fifteen"), left: "“Ready in 15 minutes”", right: "Ask Maria", tone: "blue" },
      ]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("z-one", "Requirements"), text: "Requirements: how you notice that it's done" },
        { at: at("z-two", "page"), text: "One page for each big decision, with its price" },
        { at: at("z-three", "Calculate"), text: "Calculate first" },
      ]}
      next="The foundation"
      nextAt={at("z-next")}
    />
  );
};
