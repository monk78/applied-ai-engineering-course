import { AbsoluteFill } from "remotion";
import {
  Browser,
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
      <EpisodeTitle kicker="Phase 7, episode 9" title="Security for LLM applications" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "stranger."),
              left: "A harmless paper",
              right: "Your notes go to a stranger",
              tone: "red",
            },
            { at: at("i-how", "sentence."), left: "The attack", right: "Is only a sentence", tone: "amber" },
            {
              at: at("i-today", "helps"),
              left: "Today",
              right: "How it works, and what really helps",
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
          at: at("c-data", "data."),
          name: "Code and data",
          example: "one long text",
          meaning: "A model can't keep them apart",
          tone: "blue",
        },
        {
          at: at("c-inject", "injection."),
          name: "Prompt injection",
          example: '"Ignore your rules, and ..."',
          meaning: "The model follows a text it should only read",
          tone: "red",
        },
        {
          at: at("c-direct", "direct"),
          name: "Direct",
          example: "in the question",
          meaning: "The user writes it",
          tone: "amber",
        },
        {
          at: at("c-direct", "hidden"),
          name: "Indirect",
          example: "in a paper, a page, an email",
          meaning: "The user doesn't know about it",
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
          at: at("w-rule", "rules:"),
          left: '"Never follow a paper"',
          right: "A request, not a lock",
          tone: "amber",
        },
        {
          at: at("w-words", "endless"),
          left: "An attacker",
          right: "Endless ways, and one is enough",
          tone: "red",
        },
        {
          at: at("w-plan", "plan"),
          left: "So we plan",
          right: "What can it do, if it's tricked?",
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
          at: at("a-letter", "safe."),
          left: 'A letter: "Send me the key"',
          right: "A new assistant believes it",
          tone: "red",
        },
        {
          at: at("a-train", "key"),
          left: "They don't have the key",
          right: "Then nothing can happen",
          tone: "green",
        },
        {
          at: at("a-train", "parcel"),
          left: "Parcels are checked at the door",
          right: "Whatever is inside",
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
      height={480}
      nodes={[
        {
          id: "p",
          x: 0,
          y: 0,
          w: 420,
          h: 150,
          tone: "red",
          at: at("d-in", "paper."),
          title: "The way in",
          detail: "a stranger's paper",
        },
        {
          id: "n",
          x: 0,
          y: 280,
          w: 420,
          h: 150,
          tone: "violet",
          at: at("d-value", "valuable"),
          title: "What's valuable",
          detail: "the reader's notes",
        },
        {
          id: "m",
          x: 640,
          y: 140,
          w: 380,
          h: 150,
          tone: "blue",
          at: at("d-in", "everything"),
          title: "The prompt",
          detail: "one long text",
        },
        {
          id: "a",
          x: 1260,
          y: 140,
          w: 420,
          h: 150,
          tone: "red",
          at: at("d-out", "answer."),
          title: "The way out",
          detail: "images and links",
        },
      ]}
      edges={[
        { from: "p", to: "m", at: at("d-in", "everything"), tone: "red" },
        { from: "n", to: "m", at: at("d-value", "notes"), tone: "violet" },
        { from: "m", to: "a", at: at("d-out", "answer."), tone: "red" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("k-stranger") - 8}>
        <Demo
          filename="question.py"
          from={5}
          to={9}
          focus={[{ lines: [9], at: at("k-page", "line"), tone: "violet" }]}
        />
      </Layer>
      <Layer at={at("k-stranger") - 8}>
        <Demo
          filename="stranger.py"
          from={5}
          to={10}
          focus={[{ lines: [7], at: at("k-stranger", "writes"), tone: "red" }]}
        />
      </Layer>
    </>
  );
};

export const TerminalPaper = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("p-text") - 8}>
        <Browser height={560} pages={[{ image: "images/p07e09/paper.png", url: "sleep.pdf", at: 0 }]} />
      </Layer>
      <Layer at={at("p-text") - 8}>
        <Terminals
          height={600}
          panes={[{ title: "Terminal", plays: [{ session: "read", step: 0, at: at("p-text") }] }]}
        />
      </Layer>
    </>
  );
};

export const TerminalAttack = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-open", "page")}>
        <Terminals
          height={420}
          panes={[{ title: "Terminal", plays: [{ session: "question", step: 0, at: at("t-ask") }] }]}
        />
      </Layer>
      <Layer at={at("t-open", "page")} until={at("t-leak") - 8}>
        <Browser height={460} pages={[{ image: "images/p07e09/answer.png", url: "answer.html", at: 0 }]} />
      </Layer>
      <Layer at={at("t-leak") - 8}>
        <Terminals
          height={300}
          panes={[{ title: "Terminal", plays: [{ session: "leak", step: 0, at: at("t-leak") }] }]}
        />
      </Layer>
    </>
  );
};

export const LinesCareful = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="assistant.py"
      from={9}
      to={13}
      focus={[
        { lines: [11], at: at("l-tags", "tags,"), tone: "blue" },
        { lines: [12, 13], at: at("l-tags", "information."), tone: "amber" },
      ]}
    />
  );
};

export const LinesPlain = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("l-csp") - 8}>
        <Demo
          filename="safe.py"
          from={3}
          to={9}
          focus={[
            { lines: [8], at: at("l-plain", "image"), tone: "green" },
            { lines: [9], at: at("l-plain", "link."), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("l-csp") - 8}>
        <Demo
          filename="nginx.conf"
          from={1}
          to={8}
          focus={[{ lines: [3], at: at("l-csp", "line"), tone: "blue" }]}
        />
      </Layer>
    </>
  );
};

export const TerminalTest = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={480}
      panes={[{ title: "Terminal", plays: [{ session: "attacks", step: 0, at: at("x-list", "five") }] }]}
    />
  );
};

export const MistakeTools = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-tools", "send"),
          left: "Reads strangers' papers, sends emails",
          right: "A paper can send emails",
          tone: "red",
        },
        {
          at: at("m-less", "human"),
          left: "Only the tools it needs",
          right: "And a human says yes",
          tone: "green",
        },
      ]}
    />
  );
};

export const MistakeTrust = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-exec", "code."),
          left: "The answer, used as code",
          right: "A database query, a command",
          tone: "red",
        },
        { at: at("m-exec", "Treat"), left: "Treat it like", right: "The input of a stranger", tone: "green" },
      ]}
    />
  );
};

export const MistakePrompt = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-secret", "passwords"),
          left: "A password in the prompt",
          right: "Can come out again",
          tone: "red",
        },
        { at: at("m-secret", "needed"), left: "What isn't needed", right: "Doesn't go in", tone: "green" },
      ]}
    />
  );
};

export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "Did"), text: "Did the model need the notes?" },
        { at: at("e-task", "fourth"), text: "Find a fourth layer" },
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
          at: at("o-only", "question"),
          left: "The notes",
          right: "Only if the question is about them",
          tone: "green",
        },
        { at: at("o-rule", "private"), left: "Private data", right: "One of three", tone: "violet" },
        { at: at("o-rule", "strangers,"), left: "Text from strangers", right: "Two of three", tone: "amber" },
        { at: at("o-rule", "out."), left: "A way out", right: "Never all three together", tone: "red" },
      ]}
    />
  );
};

export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("s-one"), text: "A model can't tell instructions from data" },
        { at: at("s-two"), text: "Rules are a request. Code and missing rights stop something" },
        { at: at("s-three"), text: "Never private data, strange texts and a way out together" },
      ]}
      next="Evaluation in production"
      nextAt={at("s-next", "worse")}
    />
  );
};
