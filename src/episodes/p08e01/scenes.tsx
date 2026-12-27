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
      <EpisodeTitle kicker="Phase 8, episode 1" title="What a forward deployed engineer does" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "customer."),
              left: "At the customer",
              right: "20,000 papers, and a vague problem",
              tone: "amber",
            },
            {
              at: at("i-role", "works"),
              left: "A forward deployed engineer",
              right: "Builds there, until it's really used",
              tone: "blue",
            },
            {
              at: at("i-phase", "customer"),
              left: "This phase",
              right: "One customer, first day to handover",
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
          at: at("c-product"),
          name: "Product engineer",
          example: "one product",
          meaning: "For many customers, in general",
          tone: "blue",
        },
        {
          at: at("c-consult"),
          name: "Consultant",
          example: "a report",
          meaning: "Gives advice, others build",
          tone: "amber",
        },
        {
          at: at("c-fde", "builds,"),
          name: "Forward deployed engineer",
          example: "working software",
          meaning: "At one customer, with their data",
          tone: "green",
        },
        {
          at: at("c-military", "military."),
          name: "Forward deployed",
          example: "out there",
          meaning: "Where it happens, not at the headquarters",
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
          at: at("w-demo", "way."),
          left: "A demo",
          right: "Quick. A tool that people trust isn't.",
          tone: "amber",
        },
        {
          at: at("w-data", "heads."),
          left: "Data and rules",
          right: "In a mess, or only in people's heads",
          tone: "red",
        },
        {
          at: at("w-near", "next"),
          left: "You find out",
          right: "Next to the people who do the work",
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
          at: at("a-factory", "straight."),
          left: "The factory's cupboard",
          right: "No wall is straight",
          tone: "amber",
        },
        {
          at: at("a-fit", "measures"),
          left: "The fitter",
          right: "Measures, asks, cuts, adjusts",
          tone: "blue",
        },
        {
          at: at("a-back", "factory:"),
          left: "A call to the factory",
          right: "This hinge breaks every time",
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
          y: 60,
          w: 290,
          h: 150,
          tone: "blue",
          at: at("d-discover"),
          title: "Discover",
          detail: "the real problem",
        },
        {
          id: "b",
          x: 348,
          y: 60,
          w: 290,
          h: 150,
          tone: "violet",
          at: at("d-scope"),
          title: "Pilot",
          detail: "small, measurable",
        },
        {
          id: "c",
          x: 696,
          y: 60,
          w: 290,
          h: 150,
          tone: "blue",
          at: at("d-build"),
          title: "Build",
          detail: "in their environment",
        },
        {
          id: "d",
          x: 1044,
          y: 60,
          w: 290,
          h: 150,
          tone: "amber",
          at: at("d-prove"),
          title: "Prove",
          detail: "with numbers",
        },
        {
          id: "e",
          x: 1392,
          y: 60,
          w: 288,
          h: 150,
          tone: "green",
          at: at("d-hand"),
          title: "Hand over",
          detail: "works without you",
        },
      ]}
      edges={[
        { from: "a", to: "b", at: at("d-scope"), tone: "violet" },
        { from: "b", to: "c", at: at("d-build"), tone: "blue" },
        { from: "c", to: "d", at: at("d-prove"), tone: "amber" },
        { from: "d", to: "e", at: at("d-hand"), tone: "green" },
      ]}
    />
  );
};

export const Customer = () => {
  const { at } = useCues();
  return (
    <Cards
      cards={[
        {
          at: at("h-who"),
          name: "Halden Biolabs",
          example: "invented customer",
          meaning: "80 people, research on sleep",
          tone: "blue",
        },
        {
          at: at("h-maria"),
          name: "Maria",
          example: "leads the research",
          meaning: 'She pays: "make our research faster"',
          tone: "violet",
        },
        {
          at: at("h-jonas"),
          name: "Jonas",
          example: "researcher",
          meaning: "He'd use it every day, and has doubts",
          tone: "green",
        },
        { at: at("h-priya"), name: "Priya", example: "IT", meaning: "She has to run it", tone: "amber" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("k-kind") - 8}>
        <Phrases
          lines={[
            { at: at("k-why", "build."), text: "On the first day, you don't build", tone: "neutral" },
            { at: at("k-why", "look"), text: "You look at the real data", tone: "blue" },
            {
              at: at("k-why", "twenty"),
              text: "“We have twenty papers for the test, all PDFs”",
              tone: "amber",
            },
          ]}
        />
      </Layer>
      <Layer at={at("k-kind") - 8}>
        <Demo
          filename="look.py"
          from={11}
          to={23}
          focus={[
            { lines: [11, 12, 13], at: at("k-kind", "kind"), tone: "violet" },
            { lines: [12, 13], at: at("k-copy"), tone: "blue" },
            { lines: [14, 15, 16, 17], at: at("k-copy", "fingerprint"), tone: "green" },
          ]}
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
          filename="look.py"
          from={18}
          to={23}
          focus={[
            { lines: [18, 19, 20], at: at("l-lock", "password."), tone: "amber" },
            { lines: [21, 22], at: at("l-scan", "photo"), tone: "red" },
          ]}
        />
      </Layer>
      <Layer at={at("l-count") - 8}>
        <Demo
          filename="look.py"
          from={26}
          to={30}
          focus={[
            { lines: [27, 28, 29], at: at("l-count", "line"), tone: "blue" },
            { lines: [30], at: at("l-count", "share"), tone: "green" },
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
      <Layer at={0} until={at("t-names") - 8}>
        <Terminals
          height={340}
          panes={[{ title: "Terminal", plays: [{ session: "claim", step: 0, at: at("t-claim", "check.") }] }]}
        />
      </Layer>
      <Layer at={at("t-names") - 8} until={at("t-look") - 8}>
        <Terminals
          height={520}
          panes={[{ title: "Terminal", plays: [{ session: "claim", step: 1, at: at("t-names") }] }]}
        />
      </Layer>
      <Layer at={at("t-look") - 8}>
        <Terminals
          height={480}
          panes={[{ title: "Terminal", plays: [{ session: "look", step: 0, at: at("t-look") }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeBuild = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-build", "build."),
          left: "Hear the wish, build",
          right: "Beautiful, and nobody needed it",
          tone: "red",
        },
        {
          at: at("m-watch", "hour"),
          left: "One hour next to Jonas",
          right: "More than ten meetings",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeYes = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-yes", "everything,"),
          left: "Yes to everything",
          right: "A version nobody can maintain",
          tone: "red",
        },
        {
          at: at("m-no", "friendly"),
          left: "A friendly no",
          right: "With a reason and another idea",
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
        { at: at("m-boss", "Maria"), left: "Maria", right: "Pays for it", tone: "violet" },
        { at: at("m-boss", "Jonas"), left: "Jonas", right: "Has to use it", tone: "green" },
        { at: at("m-boss", "Priya"), left: "Priya", right: "Has to run it", tone: "amber" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "Six"), text: "Six of 23 files are ready" },
        { at: at("e-task", "tell"), text: "What do you tell Maria tomorrow?" },
        { at: at("e-task", "three"), text: "Three sentences: found, means, suggest" },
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
          at: at("o-found", "six"),
          left: "We've found",
          right: "6 papers ready, 7 scans need one more step",
          tone: "blue",
        },
        {
          at: at("o-means", "know"),
          left: "It means",
          right: "The old studies would be missing",
          tone: "amber",
        },
        {
          at: at("o-suggest", "suggest"),
          left: "We suggest",
          right: "Start with 6. Jonas picks the scans",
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
        { at: at("s-one"), text: "Build at the customer, until it's really used" },
        { at: at("s-two"), text: "One pays, one uses it, one runs it" },
        { at: at("s-three"), text: "On the first day, look at the real data" },
      ]}
      next="Discovery"
      nextAt={at("s-next", "behind")}
    />
  );
};
