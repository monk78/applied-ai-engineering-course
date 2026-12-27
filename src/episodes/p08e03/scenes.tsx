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
  Reveal,
  Rows,
  Terminals,
} from "../../components";
import { useCues } from "../../lib/scene";
import { color, font, STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 8, episode 3" title="Running a customer workshop" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "expensive."),
              left: "14 people, 90 minutes",
              right: '"That was interesting"',
              tone: "red",
            },
            {
              at: at("i-today", "decisions,"),
              left: "A good workshop",
              right: "Ends with decisions, not with notes",
              tone: "green",
            },
            { at: at("i-stage", "least."), left: "The leader", right: "Talks the least", tone: "blue" },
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
          at: at("c-map", "map."),
          name: "Stakeholder map",
          example: "Maria, Priya, Jonas, ...",
          meaning: "Who can help, stop, or has to live with it?",
          tone: "blue",
        },
        {
          at: at("c-agenda", "agenda."),
          name: "Agenda",
          example: "title, time, result",
          meaning: "What exists at the end of each block?",
          tone: "violet",
        },
        {
          at: at("c-log", "log."),
          name: "Decision log",
          example: "what, why, owner, date",
          meaning: "What was decided, and the next step",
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
          at: at("w-hear", "hear"),
          left: "In one room",
          right: "They hear each other, not only you",
          tone: "blue",
        },
        { at: at("w-conflict", "conflicts"), left: "Conflicts", right: "Visible early", tone: "amber" },
        {
          at: at("w-own", "decided"),
          left: "Decided themselves",
          right: "So they'll support it later",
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
          at: at("a-guide", "guide."),
          left: "The mountain guide",
          right: "Knows the way, watches the time",
          tone: "blue",
        },
        { at: at("a-guide", "walk"), left: "The others", right: "Walk themselves", tone: "green" },
        {
          at: at("a-stop", "crossing,"),
          left: "At every crossing",
          right: "Is everybody still here?",
          tone: "amber",
        },
      ]}
    />
  );
};

export const Architecture = () => {
  const { at } = useCues();
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 0,
          width: 1560,
          height: 540,
          borderLeft: `3px solid ${color.line}`,
          borderBottom: `3px solid ${color.line}`,
        }}
      />
      <Reveal
        at={at("d-axes", "decide?")}
        style={{
          position: "absolute",
          left: 84,
          top: 6,
          fontFamily: font.sans,
          fontSize: 28,
          color: color.muted,
        }}
      >
        Can decide a lot
      </Reveal>
      <Reveal
        at={at("d-axes", "day?")}
        style={{
          position: "absolute",
          right: 70,
          top: 556,
          fontFamily: font.sans,
          fontSize: 28,
          color: color.muted,
        }}
      >
        Their day changes a lot
      </Reveal>
      <Diagram
        width={STAGE.width}
        height={540}
        nodes={[
          {
            id: "m",
            x: 420,
            y: 60,
            w: 400,
            h: 130,
            title: "Maria",
            detail: "pays, decides",
            tone: "violet",
            at: at("d-maria"),
          },
          {
            id: "p",
            x: 900,
            y: 90,
            w: 400,
            h: 130,
            title: "Priya",
            detail: "can stop everything",
            tone: "amber",
            at: at("d-priya"),
          },
          {
            id: "j",
            x: 1200,
            y: 370,
            w: 400,
            h: 130,
            title: "Jonas, Lena, Tom",
            detail: "use it every day",
            tone: "green",
            at: at("d-jonas"),
          },
          {
            id: "l",
            x: 130,
            y: 270,
            w: 460,
            h: 130,
            title: "Data protection",
            detail: "often forgotten",
            tone: "red",
            at: at("d-legal", "protection."),
          },
        ]}
        edges={[]}
      />
    </>
  );
};
export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="agenda.toml"
      from={9}
      to={23}
      focus={[
        { lines: [9, 10, 11, 12, 13], at: at("k-block"), tone: "blue" },
        { lines: [13], at: at("k-result"), tone: "violet" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-time") - 8}>
        <Demo
          filename="check.py"
          from={8}
          to={11}
          focus={[{ lines: [10, 11], at: at("l-result", "looks"), tone: "blue" }]}
        />
      </Layer>
      <Layer at={at("l-time") - 8}>
        <Demo
          filename="check.py"
          from={13}
          to={19}
          focus={[
            { lines: [13, 14, 15], at: at("l-time", "adds"), tone: "amber" },
            { lines: [17, 18, 19], at: at("l-talk"), tone: "violet" },
          ]}
        />
      </Layer>
    </>
  );
};

export const TerminalFirst = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-second") - 8}>
        <Terminals
          height={560}
          panes={[{ title: "Terminal", plays: [{ session: "first", step: 0, at: at("t-first") }] }]}
        />
      </Layer>
      <Layer at={at("t-second") - 8}>
        <Terminals
          height={480}
          panes={[{ title: "Terminal", plays: [{ session: "second", step: 0, at: at("t-second") }] }]}
        />
      </Layer>
    </>
  );
};

export const TerminalLog = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("g-log") - 8}>
        <Phrases
          lines={[
            { at: at("g-never", "what"), text: "What must never happen?", tone: "blue" },
            { at: at("g-never", "papers"), text: "“Papers may never leave our building.”", tone: "amber" },
            { at: at("g-never", "changes"), text: "It changes our whole design", tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={at("g-log") - 8}>
        <Terminals
          height={480}
          panes={[{ title: "Terminal", plays: [{ session: "log", step: 0, at: at("g-log") }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeDemo = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("m-demo", "long"), left: "A long demo first", right: "Buttons and colors", tone: "red" },
        { at: at("m-later", "end,"), left: "At the end", right: "With their own papers", tone: "green" },
      ]}
    />
  );
};

export const MistakeBoss = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-boss", "first."),
          left: "Maria speaks first",
          right: "Everybody agrees with her",
          tone: "red",
        },
        { at: at("m-boss", "last."), left: "Maria speaks last", right: "You hear everybody", tone: "green" },
      ]}
    />
  );
};

export const MistakeFight = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-fight", "detail"),
          left: "20 minutes about a detail",
          right: "12 people are waiting",
          tone: "red",
        },
        {
          at: at("m-fight", "list,"),
          left: "A separate list, on the wall",
          right: "Not lost, but not for today",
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
        { at: at("e-task", "dangerous."), text: "Priya: “This whole project is too dangerous.”" },
        { at: at("e-task", "What"), text: "What do you say?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <Phrases
      lines={[
        { at: at("o-thanks", "thank"), text: "“Thank you, that's important.”", tone: "blue" },
        { at: at("o-thanks", "What"), text: "“What exactly could happen?”", tone: "blue" },
        {
          at: at("o-turn", "what"),
          text: "“What would have to be true, so that you'd feel good about it?”",
          tone: "green",
        },
        { at: at("o-turn", "list"), text: "A no becomes a list of requirements", tone: "neutral" },
      ]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("s-one"), text: "Talk to the important people before" },
        { at: at("s-two"), text: "Every block needs a result. The others talk" },
        { at: at("s-three"), text: "A decision needs an owner, and a date" },
      ]}
      next="Working with ambiguous requirements"
      nextAt={at("s-next", "faster,")}
    />
  );
};
