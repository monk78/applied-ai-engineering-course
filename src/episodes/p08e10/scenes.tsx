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
      <EpisodeTitle kicker="Phase 8, episode 10" title="From one customer to a product" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "clinic,"),
              left: "Halden, a clinic, a law firm",
              right: "Each of them has wishes",
              tone: "amber",
            },
            {
              at: at("i-trap", "yes"),
              left: "Yes to everything",
              right: "Three programs, and no time",
              tone: "red",
            },
            {
              at: at("i-today", "decide"),
              left: "Today",
              right: "How to decide, and one feature for three",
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
          at: at("c-field", "Field"),
          name: "Field notes",
          example: "the wish, and the problem",
          meaning: "What you've seen at the customer",
          tone: "blue",
        },
        {
          at: at("c-general", "generalize"),
          name: "Generalize",
          example: "3 cases → 1 thing",
          meaning: "Something that fits all of them",
          tone: "violet",
        },
        {
          at: at("c-core", "core"),
          name: "Core",
          example: "tested, explained, repaired",
          meaning: "What every customer gets, for years",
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
        { at: at("w-cost", "day."), left: "Writing a feature", right: "One day", tone: "green" },
        { at: at("w-cost", "Keeping"), left: "Keeping it", right: "Years", tone: "red" },
        {
          at: at("w-three", "Once"),
          left: "Once, twice, a third time",
          right: "Chance, interesting, build it",
          tone: "blue",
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
        { at: at("a-tailor", "tailor"), left: "A tailor", right: "Fits one person perfectly", tone: "amber" },
        {
          at: at("a-shop", "shop"),
          left: "A clothes shop",
          right: "Three sizes fit nearly everybody",
          tone: "blue",
        },
        {
          at: at("a-shop", "belt"),
          left: "The belt",
          right: "A small piece that you can adjust",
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
      height={560}
      nodes={[
        {
          id: "c",
          x: 620,
          y: 0,
          w: 440,
          h: 130,
          tone: "green",
          at: at("d-core", "core,"),
          title: "Core",
          detail: "everybody needs it",
        },
        {
          id: "s",
          x: 620,
          y: 210,
          w: 440,
          h: 130,
          tone: "blue",
          at: at("d-setting", "setting,"),
          title: "Setting",
          detail: "different, in a few ways",
        },
        {
          id: "o",
          x: 620,
          y: 420,
          w: 440,
          h: 130,
          tone: "violet",
          at: at("d-outside", "Outside,"),
          title: "Outside",
          detail: "only one customer",
        },
        {
          id: "n",
          x: 0,
          y: 420,
          w: 440,
          h: 130,
          tone: "red",
          at: at("d-no", "no."),
          title: "No",
          detail: "politely, with a reason",
        },
        {
          id: "w",
          x: 0,
          y: 210,
          w: 440,
          h: 130,
          tone: "amber",
          at: 0,
          title: "A wish",
          detail: "and the problem behind it",
        },
      ]}
      edges={[
        { from: "w", to: "c", at: at("d-core", "core,"), tone: "green" },
        { from: "w", to: "s", at: at("d-setting", "setting,"), tone: "blue" },
        { from: "w", to: "o", at: at("d-outside", "Outside,"), tone: "violet" },
        { from: "w", to: "n", at: at("d-no", "no."), tone: "red", exit: "bottom", enter: "top" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="notes.csv"
      from={1}
      to={10}
      focus={[
        { lines: [5, 6, 9], at: at("k-wish", "Copy"), tone: "blue" },
        { lines: [1, 5, 6, 9], at: at("k-problem", "column"), tone: "violet" },
        { lines: [1], at: at("k-hours", "last"), tone: "green" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="decide.py"
      from={5}
      to={15}
      focus={[
        { lines: [5, 6, 7], at: at("l-group", "together,"), tone: "blue" },
        { lines: [11, 12], at: at("l-rule", "Almost"), tone: "red" },
        { lines: [13, 14], at: at("l-rule", "Only"), tone: "violet" },
        { lines: [15], at: at("l-rule", "Otherwise,"), tone: "green" },
        { lines: [10, 11, 12, 13, 14, 15], at: at("l-talk", "discuss"), tone: "amber" },
      ]}
    />
  );
};

export const TerminalDecide = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={480}
      panes={[{ title: "Terminal", plays: [{ session: "decide", step: 0, at: at("t-first") }] }]}
    />
  );
};

export const Build = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={at("b-table") - 20} until={at("b-run") - 8}>
        <Demo
          filename="formats.py"
          from={16}
          to={24}
          focus={[
            { lines: [20, 21, 22, 23, 24], at: at("b-table", "table"), tone: "green" },
            { lines: [16, 17], at: at("b-table", "function:"), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={at("b-run") - 8}>
        <Terminals
          height={620}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "copy", step: 0, at: at("b-run") },
                { session: "copy", step: 1, at: at("b-run", "footnotes") },
                { session: "copy", step: 2, at: at("b-run", "form") },
              ],
            },
          ]}
        />
      </Layer>
    </>
  );
};

export const MistakeLoud = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-loud", "biggest"),
          left: "Only the biggest customer",
          right: "One day, it's their program",
          tone: "red",
        },
        {
          at: at("m-loud", "Write"),
          left: "Every wish, in the same list",
          right: "From everybody",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeEarly = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-early", "first"),
          left: "One customer, built for a hundred",
          right: "You don't know them yet",
          tone: "red",
        },
        {
          at: at("m-early", "second"),
          left: "Generalize with the second one",
          right: "From real cases",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeSilent = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-silent", "maybe."),
          left: "“Maybe, one day”",
          right: "Nobody hears about it again",
          tone: "red",
        },
        {
          at: at("m-silent", "tell"),
          left: "A clear no, or “it's there now”",
          right: "With a reason, to the person who asked",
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
        { at: at("e-task", "university."), text: "A university: read out loud, for a blind colleague" },
        { at: at("e-task", "laboratory"), text: "In our list: the laboratory without free hands" },
        { at: at("e-task", "do"), text: "What do you do now?" },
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
          at: at("o-same", "nearly"),
          left: "The same problem",
          right: "Somebody can't look at the screen",
          tone: "blue",
        },
        {
          at: at("o-not", "hours"),
          left: "Hours aren't everything",
          right: "It decides if they can use it at all",
          tone: "amber",
        },
        {
          at: at("o-small", "smallest"),
          left: "Start small",
          right: "Does it work with their screen reader?",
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
        { at: at("s-one"), text: "The wish, and the problem behind it" },
        { at: at("s-two"), text: "Core, setting, outside, or no" },
        { at: at("s-three"), text: "Generalize late, from real cases" },
      ]}
      next="Phase 9, single sign-on"
      nextAt={at("s-next", "nine,")}
    />
  );
};
