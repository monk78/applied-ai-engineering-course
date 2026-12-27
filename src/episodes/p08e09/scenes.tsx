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
      <EpisodeTitle kicker="Phase 8, episode 9" title="Demos, trust and handover" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "Fourteen"),
              left: "14 people, 30 minutes",
              right: "Will they ever trust it?",
              tone: "amber",
            },
            {
              at: at("i-two", "leave."),
              left: "Then you leave",
              right: "It has to keep running",
              tone: "red",
            },
            {
              at: at("i-today", "limits,"),
              left: "Today",
              right: "An honest demo, and a real handover",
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
          at: at("c-demo", "question"),
          name: "Demo",
          example: "one real question",
          meaning: "Not a tour through the buttons",
          tone: "blue",
        },
        {
          at: at("c-trust", "know"),
          name: "Trust",
          example: "it says what it can't do",
          meaning: "Not: perfect answers",
          tone: "green",
        },
        {
          at: at("c-handover", "run"),
          name: "Handover",
          example: "they've done it",
          meaning: "Not: you've explained it",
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
        {
          at: at("w-first", "works."),
          left: "You only show what works",
          right: "On Monday, one bad answer ends the trust",
          tone: "red",
        },
        {
          at: at("w-know", "surprise"),
          left: "You show a limit, too",
          right: "It works as promised",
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
          at: at("a-explain", "explain"),
          left: "Explained for hours",
          right: "You still can't drive",
          tone: "red",
        },
        { at: at("a-seat", "watch."), left: "First", right: "You watch", tone: "blue" },
        {
          at: at("a-seat", "drive,"),
          left: "Then",
          right: "You drive, the teacher sits next to you",
          tone: "amber",
        },
        {
          at: at("a-seat", "empty."),
          left: "One day",
          right: "The seat next to you is empty",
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
          id: "r",
          x: 0,
          y: 60,
          w: 440,
          h: 130,
          tone: "blue",
          at: at("d-rehearse", "rehearse"),
          title: "Rehearse",
          detail: "the real assistant, the real room",
        },
        {
          id: "d",
          x: 620,
          y: 60,
          w: 440,
          h: 130,
          tone: "violet",
          at: at("d-demo", "demo."),
          title: "The demo",
          detail: "Jonas gives it",
        },
        {
          id: "w",
          x: 1240,
          y: 60,
          w: 440,
          h: 130,
          tone: "amber",
          at: at("d-together", "week,"),
          title: "One week together",
          detail: "Priya runs it, we watch",
        },
        {
          id: "a",
          x: 1240,
          y: 390,
          w: 440,
          h: 130,
          tone: "green",
          at: at("d-alone", "alone,"),
          title: "Alone",
          detail: "we can be reached by phone",
        },
      ]}
      edges={[
        { from: "r", to: "d", at: at("d-demo", "demo."), tone: "neutral" },
        { from: "d", to: "w", at: at("d-together", "week,"), tone: "neutral" },
        { from: "w", to: "a", at: at("d-alone", "alone,"), tone: "green", exit: "bottom", enter: "top" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="demo.toml"
      from={1}
      to={14}
      focus={[
        { lines: [2, 3, 4], at: at("k-say", "sentence"), tone: "blue" },
        { lines: [2, 3], at: at("k-real", "first"), tone: "green" },
        { lines: [7, 8, 9], at: at("k-limit", "second"), tone: "amber" },
        { lines: [11, 12, 13, 14], at: at("k-check", "third"), tone: "violet" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="rehearse.py"
      from={7}
      to={13}
      focus={[
        { lines: [8, 9, 10], at: at("l-ask", "asks"), tone: "blue" },
        { lines: [11, 12], at: at("l-expect", "find"), tone: "amber" },
      ]}
    />
  );
};

export const TerminalRehearse = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={480}
      panes={[{ title: "Terminal", plays: [{ session: "rehearse", step: 0, at: at("t-good") }] }]}
    />
  );
};

export const Promise = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("p-can", "good"),
          left: "It's good at",
          right: "Finding the place in your 200 papers",
          tone: "green",
        },
        {
          at: at("p-cannot", "can't"),
          left: "It can't",
          right: "Read scans and tables, judge a study",
          tone: "red",
        },
        {
          at: at("p-you", "job:"),
          left: "You",
          right: "Click on the source, before you use it",
          tone: "blue",
        },
      ]}
    />
  );
};

export const TerminalHandover = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("h-run") - 8}>
        <Demo
          filename="handover.toml"
          from={1}
          to={8}
          height={420}
          focus={[
            { lines: [1], at: at("h-list", "alone,"), tone: "blue" },
            { lines: [3, 4, 5, 6, 7, 8], at: at("h-list", "tasks."), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={at("h-run") - 8}>
        <Terminals
          height={480}
          panes={[{ title: "Terminal", plays: [{ session: "ready", step: 0, at: at("h-run") }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeLive = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("m-live", "own"), left: "First your own three", right: "Rehearsed", tone: "green" },
        {
          at: at("m-live", "before"),
          left: "Then theirs",
          right: "“I don't know what's coming either”",
          tone: "amber",
        },
      ]}
    />
  );
};

export const MistakeHuman = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-human", "knows,"),
          left: "“It knows, it thinks”",
          right: "People trust it like a colleague",
          tone: "red",
        },
        {
          at: at("m-human", "found"),
          left: "“It has found this in the papers”",
          right: "That's what it does",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeDoc = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-doc", "hundred"),
          left: "A hundred pages, on the last day",
          right: "Nobody reads them",
          tone: "red",
        },
        {
          at: at("m-doc", "one"),
          left: "One page per task",
          right: "Where Priya gets stuck, the page is wrong",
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
        { at: at("e-task", "six"), text: "All six tasks have to become “ok”" },
        { at: at("e-task", "Who"), text: "Who does what, on which day?" },
        { at: at("e-task", "what"), text: "What do you do meanwhile?" },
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
          at: at("o-lena", "second"),
          left: "Monday, Tuesday",
          right: "Lena: start, stop, logs, new version",
          tone: "blue",
        },
        {
          at: at("o-backup", "Wednesday,"),
          left: "Wednesday, Thursday",
          right: "Priya, then Lena: restore the backup",
          tone: "amber",
        },
        {
          at: at("o-backup", "Friday,"),
          left: "Friday",
          right: "Together: change the model",
          tone: "violet",
        },
        { at: at("o-you", "hands"), left: "You", right: "Hands off the keyboard", tone: "green" },
      ]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("s-one"), text: "One real question, and an honest limit" },
        { at: at("s-two"), text: "Rehearse with the real system" },
        { at: at("s-three"), text: "Handed over: two people have done it alone" },
      ]}
      next="From one customer to a product"
      nextAt={at("s-next", "notebook.")}
    />
  );
};
