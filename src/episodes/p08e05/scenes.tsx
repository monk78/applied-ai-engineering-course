import { AbsoluteFill } from "remotion";
import { Cards, Demo, Diagram, EpisodeTitle, Layer, Phrases, Recap, Rows, Terminals } from "../../components";
import { useCues } from "../../lib/scene";
import { STAGE } from "../../theme/tokens";

export const Intro = () => {
  const { at } = useCues();
  return (
    <AbsoluteFill>
      <EpisodeTitle kicker="Phase 8, episode 5" title="Scoping and proving value" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "end."),
              left: "Many pilots",
              right: "Never fail, and never end",
              tone: "amber",
            },
            {
              at: at("i-reason", "written"),
              left: "Nobody wrote down",
              right: "What “good” would mean",
              tone: "red",
            },
            {
              at: at("i-today", "pass,"),
              left: "Today",
              right: "A pilot that can pass, or fail",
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
          at: at("c-pilot", "pilot"),
          name: "Pilot",
          example: "3 people, 2 weeks",
          meaning: "Real people, real data, real work",
          tone: "blue",
        },
        {
          at: at("c-scope", "scope"),
          name: "Scope",
          example: "not_included = [...]",
          meaning: "What belongs to it, and what doesn't",
          tone: "violet",
        },
        {
          at: at("c-assumption", "test"),
          name: "Assumption test",
          example: "one hour",
          meaning: "What has to be true? Test that first",
          tone: "amber",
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
          at: at("w-learn", "change"),
          left: "After two weeks",
          right: "You can still change everything",
          tone: "green",
        },
        {
          at: at("w-risk", "agree"),
          left: "Easy to say yes to",
          right: "Two weeks, and one number",
          tone: "blue",
        },
        { at: at("w-stop", "result,"), left: "If it fails", right: "That's a result, too", tone: "amber" },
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
        { at: at("a-cook", "menu"), left: "A new soup", right: "No new menu for 50 tables", tone: "amber" },
        { at: at("a-taste", "guests."), left: "One pot, three guests", right: "On a Tuesday", tone: "blue" },
        {
          at: at("a-taste", "before:"),
          left: "Decided before",
          right: "Two order it again: on the menu",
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
      height={420}
      nodes={[
        {
          id: "a",
          x: 0,
          y: 100,
          w: 370,
          h: 150,
          tone: "amber",
          at: at("d-assume", "test."),
          title: "Assumption test",
          detail: "one hour",
        },
        {
          id: "b",
          x: 436,
          y: 100,
          w: 370,
          h: 150,
          tone: "violet",
          at: at("d-limit", "limits."),
          title: "Limits",
          detail: "pass and fail, signed",
        },
        {
          id: "c",
          x: 872,
          y: 100,
          w: 370,
          h: 150,
          tone: "blue",
          at: at("d-run", "pilot"),
          title: "Pilot",
          detail: "two weeks",
        },
        {
          id: "d",
          x: 1308,
          y: 100,
          w: 372,
          h: 150,
          tone: "green",
          at: at("d-decide", "meeting"),
          title: "Decision",
          detail: "go on, stop, or change",
        },
      ]}
      edges={[
        { from: "a", to: "b", at: at("d-limit", "limits."), tone: "violet" },
        { from: "b", to: "c", at: at("d-run", "pilot"), tone: "blue" },
        { from: "c", to: "d", at: at("d-decide", "meeting"), tone: "green" },
      ]}
    />
  );
};

export const Assumption = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("k-list") - 8}>
        <Phrases
          lines={[
            { at: at("k-what", "model,"), text: "The model?", tone: "neutral" },
            { at: at("k-what", "server."), text: "The server?", tone: "neutral" },
            { at: at("k-what", "answers"), text: "What if the answers aren't in the papers?", tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={at("k-list") - 8}>
        <Demo
          filename="assumption.py"
          from={3}
          to={14}
          focus={[
            { lines: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13], at: at("k-list", "ten"), tone: "blue" },
            { lines: [7, 9, 11], at: at("k-list", "where"), tone: "amber" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="pilot.toml"
      from={1}
      to={13}
      focus={[
        { lines: [1], at: at("l-question", "one"), tone: "blue" },
        { lines: [2, 3, 4], at: at("l-scope", "names,"), tone: "violet" },
        { lines: [5], at: at("l-scope", "not"), tone: "amber" },
        { lines: [7, 8, 9, 10], at: at("l-pass", "three"), tone: "green" },
        { lines: [12, 13], at: at("l-stop", "brake."), tone: "red" },
      ]}
    />
  );
};

export const TerminalAssume = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={420}
      panes={[{ title: "Terminal", plays: [{ session: "assume", step: 0, at: at("t-assume") }] }]}
    />
  );
};

export const TerminalDecide = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-decide") - 8}>
        <Terminals
          height={440}
          panes={[{ title: "Terminal", plays: [{ session: "rows", step: 0, at: at("t-rows") }] }]}
        />
      </Layer>
      <Layer at={at("t-decide") - 8}>
        <Terminals
          height={440}
          panes={[{ title: "Terminal", plays: [{ session: "decide", step: 0, at: at("t-decide") }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeBig = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-big", "translations,"),
          left: "Translations, tables, ...",
          right: "A big project again",
          tone: "red",
        },
        {
          at: at("m-big", "idea."),
          left: "“A good idea. For the next one.”",
          right: "It stays a pilot",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeMove = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-move", "almost"),
          left: "“55 is almost 50”",
          right: "Then you don't need a pilot",
          tone: "red",
        },
        { at: at("m-move", "move"), left: "The limit", right: "Stays where it was signed", tone: "green" },
      ]}
    />
  );
};

export const MistakeFree = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("m-free", "nobody"), left: "It passes, and then?", right: "Nobody knows", tone: "red" },
        {
          at: at("m-free", "before"),
          left: "Before the start",
          right: "Who pays for the next step?",
          tone: "green",
        },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("e-pause") - 6}>
        <Terminals
          height={420}
          panes={[{ title: "Terminal", plays: [{ session: "b", step: 0, at: at("e-task", "time") }] }]}
        />
      </Layer>
      <Layer at={at("e-pause") - 6}>
        <Phrases
          lines={[
            { at: at("e-pause"), text: "What do you do on the next day?", tone: "blue" },
            { at: at("e-pause"), text: "Pause the video and try it", tone: "violet" },
          ]}
        />
      </Layer>
    </>
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("o-go", "show"),
          left: "Visit Lena and Tom",
          right: "“Show me your last question”",
          tone: "blue",
        },
        {
          at: at("o-reason", "laboratory,"),
          left: "Lena",
          right: "No computer in the laboratory",
          tone: "amber",
        },
        { at: at("o-reason", "Tom's"), left: "Tom", right: "His papers weren't included", tone: "amber" },
        { at: at("o-value", "where"), left: "The numbers", right: "Tell you where to look", tone: "green" },
      ]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("s-one"), text: "Test the riskiest assumption first" },
        { at: at("s-two"), text: "Pass and fail, written down before the first day" },
        { at: at("s-three"), text: "And what's not included" },
      ]}
      next="Working in a customer's environment"
      nextAt={at("s-next", "house,")}
    />
  );
};
