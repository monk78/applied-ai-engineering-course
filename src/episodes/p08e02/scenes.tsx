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
      <EpisodeTitle kicker="Phase 8, episode 2" title="Discovery" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            { at: at("i-hook", "slow."), left: "Maria", right: '"The search is too slow"', tone: "amber" },
            { at: at("i-why", "wish"), left: "A wish", right: "Is often already a solution", tone: "red" },
            {
              at: at("i-today", "problem"),
              left: "Today",
              right: "Find the problem behind it",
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
          at: at("c-interview", "interview."),
          name: "Discovery interview",
          example: '"Tell me about the last time"',
          meaning: "You want to learn, not to sell",
          tone: "blue",
        },
        {
          at: at("c-map", "map."),
          name: "Workflow map",
          example: "search → open → find again",
          meaning: "Every step of today, with its minutes",
          tone: "violet",
        },
        {
          at: at("c-metric", "metric."),
          name: "Success metric",
          example: "minutes per question",
          meaning: "One number: has it become better?",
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
          at: at("w-polite", "polite,"),
          left: "“Would you use it?”",
          right: "Everybody says yes, it costs nothing",
          tone: "red",
        },
        {
          at: at("w-habit", "notice"),
          left: "What you do every day",
          right: "You don't notice anymore",
          tone: "amber",
        },
        { at: at("w-past", "last"), left: "“Show me the last time”", right: "A true story", tone: "green" },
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
          at: at("a-pill", "pill"),
          left: '"I need a pill for my back"',
          right: "A bad doctor gives you the pill",
          tone: "red",
        },
        {
          at: at("a-ask", "asks:"),
          left: '"Where does it hurt?"',
          right: "And maybe, it's your chair",
          tone: "green",
        },
      ]}
    />
  );
};

export const Questions = () => {
  const { at } = useCues();
  return (
    <Rows
      split={860}
      rows={[
        {
          at: at("q-bad", "faster"),
          left: "Would a faster search help you?",
          right: "The answer is already in it",
          tone: "red",
        },
        {
          at: at("q-last", "last"),
          left: "Tell me about the last question",
          right: "A story, not an opinion",
          tone: "green",
        },
        {
          at: at("q-show", "show"),
          left: "Can you show me that?",
          right: "Thirty open windows",
          tone: "green",
        },
        {
          at: at("q-hard", "hardest"),
          left: "What was the hardest part?",
          right: "And then: wait",
          tone: "blue",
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
      height={480}
      nodes={[
        {
          id: "a",
          x: 0,
          y: 40,
          w: 360,
          h: 150,
          tone: "blue",
          at: at("d-search", "searches,"),
          title: "Search",
          detail: "finds 8 papers",
        },
        {
          id: "b",
          x: 440,
          y: 40,
          w: 360,
          h: 150,
          tone: "blue",
          at: at("d-read"),
          title: "Open and skim",
          detail: "all of them",
        },
        {
          id: "c",
          x: 880,
          y: 40,
          w: 360,
          h: 150,
          tone: "red",
          at: at("d-again", "again,"),
          title: "Find it again",
          detail: '"I\'ve read that somewhere"',
        },
        {
          id: "d",
          x: 1320,
          y: 40,
          w: 360,
          h: 150,
          tone: "green",
          at: at("d-copy"),
          title: "Copy",
          detail: "with the source",
        },
        {
          id: "e",
          x: 880,
          y: 320,
          w: 360,
          h: 130,
          tone: "amber",
          at: at("d-copy", "colleague."),
          title: "Ask a colleague",
        },
      ]}
      edges={[
        { from: "a", to: "b", at: at("d-read"), tone: "blue" },
        { from: "b", to: "c", at: at("d-again", "again,"), tone: "red" },
        { from: "c", to: "d", at: at("d-copy"), tone: "green" },
        { from: "c", to: "e", at: at("d-copy", "colleague."), tone: "amber", exit: "bottom", enter: "top" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="observed.csv"
      from={1}
      to={10}
      focus={[
        { lines: [2, 3, 4, 5], at: at("k-list", "minutes."), tone: "blue" },
        { lines: [6, 7, 8, 9, 10], at: at("k-list", "four"), tone: "violet" },
        { lines: [1], at: at("k-ask", "person."), tone: "amber" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-sort") - 8}>
        <Demo
          filename="where.py"
          from={6}
          to={13}
          focus={[
            { lines: [8, 9], at: at("l-add", "step,"), tone: "blue" },
            { lines: [11, 12], at: at("l-add", "step,"), tone: "blue" },
            { lines: [13], at: at("l-add", "task."), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={at("l-sort") - 8}>
        <Demo
          filename="where.py"
          from={15}
          to={20}
          focus={[
            { lines: [16], at: at("l-sort", "sorts"), tone: "blue" },
            { lines: [18], at: at("l-sort", "bar"), tone: "violet" },
            { lines: [20], at: at("l-median", "median."), tone: "green" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Terminal = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-where") - 8}>
        <Terminals
          height={420}
          panes={[{ title: "Terminal", plays: [{ session: "see", step: 0, at: at("t-see") }] }]}
        />
      </Layer>
      <Layer at={at("t-where") - 8}>
        <Terminals
          height={480}
          panes={[{ title: "Terminal", plays: [{ session: "where", step: 0, at: at("t-where") }] }]}
        />
      </Layer>
    </>
  );
};

export const Back = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("b-say", "watched"),
          left: '"We\'ve watched three people"',
          right: "And not: you were wrong",
          tone: "blue",
        },
        {
          at: at("b-fit", "place"),
          left: "An answer with the exact place",
          right: "That's what they're missing",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeSolution = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-talk", "show"),
          left: "Your product, in minute five",
          right: "Now everybody talks about it",
          tone: "red",
        },
        {
          at: at("m-talk", "work."),
          left: "Their work, first",
          right: "That's what you came for",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeOne = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("m-one", "one"), left: "One interview", right: "A tool for one person", tone: "red" },
        {
          at: at("m-one", "Three"),
          left: "Three to five people",
          right: "Until you hear the same again",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeMetric = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-easy", "questions"),
          left: "Questions per day",
          right: "Also grows when answers are bad",
          tone: "red",
        },
        {
          at: at("m-real", "better"),
          left: "Minutes to an answer",
          right: "Gets better only with the work",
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
        { at: at("e-task", "twice"), text: "A search that's twice as fast: how much time does it save?" },
        { at: at("e-task", "which"), text: "Which step would you work on?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("o-calc", "calculation,") + 10}>
        <Demo
          filename="what_if.py"
          from={3}
          to={4}
          height={300}
          focus={[{ lines: [4], at: at("o-calc"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={at("o-calc", "calculation,") + 10}>
        <Terminals
          height={440}
          panes={[
            {
              title: "Terminal",
              plays: [{ session: "what_if", step: 0, at: at("o-calc", "calculation,") + 14 }],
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
        { at: at("s-one"), text: "Look for the problem behind the wish" },
        { at: at("s-two"), text: "Ask about the last time, let them show you, wait" },
        { at: at("s-three"), text: "Measure today, before you change anything" },
      ]}
      next="Running a customer workshop"
      nextAt={at("s-next", "workshop")}
    />
  );
};
