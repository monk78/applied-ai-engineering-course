import { AbsoluteFill } from "remotion";
import {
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
      <EpisodeTitle kicker="Phase 7, episode 8" title="Cost and latency" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "long"),
              left: "Some users",
              right: "Wait very long for the first word",
              tone: "amber",
            },
            {
              at: at("i-budget", "limit"),
              left: "A budget per question",
              right: "A limit for time, and one for money",
              tone: "blue",
            },
            {
              at: at("i-plan", "measure."),
              left: "Today",
              right: "Measure, improve, measure again",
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
    <Phrases
      lines={[
        { at: at("c-latency", "waits."), text: "Latency: the time that somebody waits", tone: "blue" },
        { at: at("c-sort", "middle"), text: "p50: the middle of all sorted values", tone: "green" },
        { at: at("c-p95", "p"), text: "p95: only 5 of 100 users wait longer", tone: "amber" },
        { at: at("c-why", "average"), text: "The average mixes both groups", tone: "neutral" },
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
          at: at("w-in", "reads"),
          left: "1. It reads your prompt",
          right: "The wait for the first word",
          tone: "blue",
        },
        {
          at: at("w-out", "writes,"),
          left: "2. It writes, token by token",
          right: "Often five times as expensive",
          tone: "amber",
        },
        {
          at: at("w-lever", "three"),
          left: "Three ways to save",
          right: "Read less, write less, or don't ask",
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
          at: at("a-ready", "pot,"),
          left: "The soup is already in the pot",
          right: "A cache for answers",
          tone: "green",
        },
        {
          at: at("a-prep", "onions"),
          left: "The onions are cut in the morning",
          right: "Prompt caching",
          tone: "violet",
        },
        { at: at("a-batch", "tray"), left: "A whole tray of rolls", right: "Batching", tone: "blue" },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at } = useCues();
  return (
    <Diagram
      width={STAGE.width}
      height={520}
      nodes={[
        { id: "q", x: 0, y: 40, w: 260, h: 150, tone: "blue", at: at("d-cache"), title: "Question" },
        {
          id: "c",
          x: 400,
          y: 40,
          w: 320,
          h: 150,
          tone: "green",
          at: at("d-cache", "cache."),
          title: "Answer cache",
          detail: "asked before?",
        },
        {
          id: "s",
          x: 860,
          y: 40,
          w: 320,
          h: 150,
          tone: "blue",
          at: at("d-search"),
          title: "Search",
          detail: "2 sources, not 4",
        },
        {
          id: "m",
          x: 1320,
          y: 40,
          w: 360,
          h: 150,
          tone: "violet",
          at: at("d-model"),
          title: "Model",
          detail: "knows the beginning",
        },
      ]}
      edges={[
        { from: "q", to: "c", at: at("d-cache", "look"), tone: "blue" },
        { from: "c", to: "s", at: at("d-search"), tone: "blue" },
        { from: "s", to: "m", at: at("d-model"), tone: "violet" },
        { from: "m", to: "c", at: at("d-save"), tone: "green", exit: "bottom", enter: "bottom" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("k-price")}>
        <Demo
          filename="assistant/llm.py"
          from={30}
          to={42}
          focus={[
            { lines: [35], at: at("k-usage", "usage."), tone: "violet" },
            { lines: [39, 40, 41], at: at("k-usage", "numbers:"), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={at("k-price")}>
        <Demo
          filename="assistant/llm.py"
          from={11}
          to={20}
          focus={[{ lines: [18, 19, 20], at: at("k-price", "prices."), tone: "amber" }]}
        />
      </Layer>
    </>
  );
};

export const LinesCache = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-get") - 8}>
        <Demo
          filename="assistant/answer.py"
          from={18}
          to={21}
          focus={[
            { lines: [21], at: at("l-key", "key."), tone: "blue" },
            { lines: [19], at: at("l-normal"), tone: "violet" },
            { lines: [20], at: at("l-parts", "model"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={at("l-get") - 8} until={at("l-save") - 8}>
        <Demo
          filename="assistant/answer.py"
          from={24}
          to={32}
          focus={[{ lines: [26, 27, 28, 29, 30], at: at("l-get", "table."), tone: "green" }]}
        />
      </Layer>
      <Layer at={at("l-save") - 8}>
        <Demo
          filename="assistant/answer.py"
          from={34}
          to={42}
          focus={[{ lines: [39, 40, 41, 42], at: at("l-save", "save"), tone: "green" }]}
        />
      </Layer>
    </>
  );
};

export const LinesMeasure = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("m-percent") - 8}>
        <Demo
          filename="measure.py"
          from={14}
          to={22}
          focus={[
            { lines: [15], at: at("m-questions"), tone: "blue" },
            { lines: [19], at: at("m-first", "time"), tone: "violet" },
            { lines: [22], at: at("m-first", "price."), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={at("m-percent") - 8}>
        <Demo
          filename="measure.py"
          from={9}
          to={11}
          focus={[
            { lines: [10], at: at("m-percent", "sort"), tone: "blue" },
            { lines: [11], at: at("m-percent", "place."), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalBefore = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={440}
      panes={[{ title: "Terminal", plays: [{ session: "before", step: 0, at: at("t-run", "measure.") }] }]}
    />
  );
};

export const TerminalPrefix = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("x-first") - 10}>
        <Demo
          filename="prefix.py"
          from={16}
          to={19}
          focus={[
            { lines: [16, 17], at: at("x-idea", "beginning,"), tone: "amber" },
            { lines: [18, 19], at: at("x-idea", "paper"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("x-first") - 10}>
        <Terminals
          height={440}
          panes={[{ title: "Terminal", plays: [{ session: "prefix", step: 0, at: at("x-first") - 6 }] }]}
        />
      </Layer>
    </>
  );
};

export const TerminalAfter = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("f-batch") - 6}>
        <Terminals
          height={440}
          panes={[{ title: "Terminal", plays: [{ session: "after", step: 0, at: at("f-run") }] }]}
        />
      </Layer>
      <Layer at={at("f-batch") - 6}>
        <Terminals
          height={320}
          panes={[{ title: "Terminal", plays: [{ session: "batch", step: 0, at: at("f-batch") }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeQuality = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("q-less", "missing."),
          left: "Two sources, not four",
          right: "The right one could be missing",
          tone: "red",
        },
        {
          at: at("q-eval", "evaluation"),
          left: "After every change",
          right: "Run the evaluation again",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeFront = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("n-time", "time"),
          left: "It is 09:41. You answer ...",
          right: "Every prompt starts differently",
          tone: "red",
        },
        { at: at("n-order", "same"), left: "What stays the same", right: "At the beginning", tone: "green" },
      ]}
    />
  );
};

export const MistakeGuess = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("g-guess", "suspect."),
          left: "A faster database",
          right: "Milliseconds, nobody notices",
          tone: "red",
        },
        {
          at: at("g-trace", "longest"),
          left: "The longest bar in the trace",
          right: "Start there",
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
        { at: at("e-task", "Anna"), text: "Anna asks: what's our result?" },
        { at: at("e-task", "Ben"), text: "Ben asks the same. What happens?" },
        { at: at("e-task", "change?"), text: "What do you change?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("o-user") - 8}>
        <Rows
          split={620}
          rows={[
            { at: at("o-leak", "Anna's"), left: "Ben gets Anna's answer", right: "A data leak", tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={at("o-user") - 8}>
        <Demo
          filename="solution.py"
          from={7}
          to={10}
          focus={[{ lines: [7, 9], at: at("o-user", "user"), tone: "green" }]}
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
        { at: at("s-one"), text: "Look at p50 and p95, not at the average" },
        { at: at("s-two"), text: "Don't ask twice, read less, same things first" },
        { at: at("s-three"), text: "Measure it, even what everybody recommends" },
      ]}
      next="Security for LLM applications"
      nextAt={at("s-next", "attacks")}
    />
  );
};
