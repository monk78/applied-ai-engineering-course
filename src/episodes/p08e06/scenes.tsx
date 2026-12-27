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
      <EpisodeTitle kicker="Phase 8, episode 6" title="Working in a customer's environment" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "no"),
              left: "Your computer",
              right: "Download, open a port, done",
              tone: "blue",
            },
            {
              at: at("i-rules", "connection"),
              left: "Their server room",
              right: "No internet, read-only papers",
              tone: "red",
            },
            {
              at: at("i-today", "without"),
              left: "Today",
              right: "We go in, without a special version",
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
          at: at("c-constraint", "constraint"),
          name: "Deployment constraint",
          example: "no internet",
          meaning: "A rule of the place. You can't change it",
          tone: "amber",
        },
        {
          at: at("c-config", "Configuration"),
          name: "Configuration",
          example: "halden.toml",
          meaning: "What's different for each customer",
          tone: "green",
        },
        {
          at: at("c-fork", "fork"),
          name: "Fork",
          example: "assistant-halden-final",
          meaning: "A copy of the code that goes its own way",
          tone: "red",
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
          at: at("w-first", "copy"),
          left: "Friday: copy, change 3 lines",
          right: "That feels great",
          tone: "amber",
        },
        {
          at: at("w-later", "five"),
          left: "Half a year later",
          right: "One problem, repaired five times",
          tone: "red",
        },
        {
          at: at("w-one", "one"),
          left: "One code for everybody",
          right: "One small file for each customer",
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
          at: at("a-plug", "plug"),
          left: "Another country, another socket",
          right: "You don't build a new laptop",
          tone: "amber",
        },
        {
          at: at("a-both", "adapter"),
          left: "A small adapter",
          right: "Only knows this one socket",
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
          at: at("q-net", "internet?"),
          left: "Is there internet? Through a proxy?",
          right: "Often: no, or only for some addresses",
          tone: "red",
        },
        {
          at: at("q-data", "permission?"),
          left: "Who allows us to read the data?",
          right: "Often takes the longest",
          tone: "amber",
        },
        {
          at: at("q-change", "installs"),
          left: "Who installs new versions, and when?",
          right: "Nothing changes in December",
          tone: "blue",
        },
        {
          at: at("q-log", "logs,"),
          left: "Who may see the logs?",
          right: "Often only their own IT",
          tone: "violet",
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
          w: 420,
          h: 150,
          tone: "blue",
          at: at("d-build"),
          title: "Build the image",
          detail: "at our place, once",
        },
        {
          id: "b",
          x: 630,
          y: 40,
          w: 420,
          h: 150,
          tone: "violet",
          at: at("d-carry", "file."),
          title: "One file",
          detail: "assistant.tar.gz",
        },
        {
          id: "c",
          x: 1260,
          y: 40,
          w: 420,
          h: 150,
          tone: "green",
          at: at("d-load", "loads"),
          title: "Priya's server",
          detail: "no download needed",
        },
        {
          id: "d",
          x: 1260,
          y: 330,
          w: 420,
          h: 130,
          tone: "amber",
          at: at("d-file", "file"),
          title: "halden.toml",
          detail: "papers, model, switches",
        },
      ]}
      edges={[
        { from: "a", to: "b", at: at("d-carry", "save"), tone: "violet" },
        { from: "b", to: "c", at: at("d-load", "loads"), tone: "green" },
        { from: "d", to: "c", at: at("d-file", "says"), tone: "amber", exit: "top", enter: "bottom" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="customers/halden.toml"
      from={1}
      to={5}
      focus={[
        { lines: [1, 2, 3], at: at("k-files"), tone: "blue" },
        { lines: [4], at: at("k-switch"), tone: "amber" },
        { lines: [5], at: at("k-switch", "switch:"), tone: "violet" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-protocol") - 8}>
        <Demo
          filename="settings.py"
          from={9}
          to={22}
          focus={[
            { lines: [12, 13, 14, 15, 16, 17], at: at("l-settings"), tone: "blue" },
            { lines: [10], at: at("l-forbid"), tone: "amber" },
          ]}
        />
      </Layer>
      <Layer at={at("l-protocol") - 8}>
        <Demo
          filename="papers.py"
          from={8}
          to={23}
          focus={[
            { lines: [8, 9], at: at("l-protocol", "protocol"), tone: "violet" },
            { lines: [12, 13, 14, 15, 16, 17, 18, 19, 20], at: at("l-two"), tone: "green" },
            { lines: [23], at: at("l-two", "last"), tone: "amber" },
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
      <Layer at={0} until={at("t-pack") - 8}>
        <Terminals
          height={340}
          panes={[{ title: "Terminal", plays: [{ session: "demo", step: 0, at: at("t-demo") }] }]}
        />
      </Layer>
      <Layer at={at("t-pack") - 8} until={at("t-load") - 8}>
        <Terminals
          height={440}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "pack", step: 0, at: at("t-pack") },
                { session: "pack", step: 1, at: at("t-pack", "file.") },
                { session: "pack", step: 2, at: at("t-pack", "fingerprint") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("t-load") - 8} until={at("t-run") - 8}>
        <Terminals
          height={300}
          panes={[{ title: "Terminal", plays: [{ session: "load", step: 0, at: at("t-load") }] }]}
        />
      </Layer>
      <Layer at={at("t-run") - 8} until={at("t-run", "look:") - 10}>
        <Demo
          filename="run.sh"
          from={1}
          to={4}
          height={330}
          focus={[
            { lines: [1], at: at("t-run", "network"), tone: "amber" },
            { lines: [2], at: at("t-run", "read"), tone: "blue" },
          ]}
        />
      </Layer>
      <Layer at={at("t-run", "look:") - 10}>
        <Terminals
          height={340}
          panes={[{ title: "Terminal", plays: [{ session: "run", step: 0, at: at("t-run", "look:") }] }]}
        />
      </Layer>
    </>
  );
};

export const TerminalSafe = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("r-touch") - 8}>
        <Phrases
          lines={[
            { at: at("r-promise", "really"), text: "“It really can't change our papers?”", tone: "amber" },
            { at: at("r-promise", "promise."), text: "“I promise.”", tone: "red" },
            { at: at("r-promise", "show"), text: "Show it", tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("r-touch") - 8}>
        <Terminals
          height={340}
          panes={[{ title: "Terminal", plays: [{ session: "readonly", step: 0, at: at("r-touch") }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeIf = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-if", "equals"),
          left: 'if customer == "Halden"',
          right: "One line, then fifty",
          tone: "red",
        },
        {
          at: at("m-if", "layout"),
          left: 'papers_layout = "by_year"',
          right: "The difference has a name",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeTypo = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("m-loud") - 8}>
        <Demo
          filename="typo.toml"
          from={1}
          to={4}
          focus={[{ lines: [3], at: at("m-typo", "layout,"), tone: "red" }]}
        />
      </Layer>
      <Layer at={at("m-loud") - 8}>
        <Terminals
          height={400}
          panes={[{ title: "Terminal", plays: [{ session: "typo", step: 0, at: at("m-loud") }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeLate = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-late", "day"),
          left: "On the day you need it",
          right: "Nobody's there who may say yes",
          tone: "red",
        },
        {
          at: at("m-late", "first"),
          left: "In the first week",
          right: "Write down who has to say yes",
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
        { at: at("e-task", "called"), text: "Files: 00417.pdf, 00418.pdf, ..." },
        { at: at("e-task", "separate"), text: "The titles are in index.csv" },
        { at: at("e-task", "change,"), text: "What do you change, and what not?" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="solution.py"
      from={7}
      to={13}
      focus={[{ lines: [11, 12, 13], at: at("o-class", "reads"), tone: "green" }]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("s-one"), text: "Ask for the rules of the house first" },
        { at: at("s-two"), text: "One code, one image, one small file per customer" },
        { at: at("s-three"), text: "Show what it can't do" },
      ]}
      next="Debugging a customer's environment"
      nextAt={at("s-next", "theirs.")}
    />
  );
};
