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
      <EpisodeTitle kicker="Phase 10, episode 4" title="The research agent" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={620}
          rowHeight={118}
          rows={[
            {
              at: at("i-hook", "plan,"),
              left: "Plan, wait, read, write",
              right: "Today, the assistant starts to work",
              tone: "blue",
            },
            {
              at: at("i-parts", "comfortable"),
              left: "In phase 6",
              right: "One user, all papers",
              tone: "amber",
            },
            {
              at: at("i-today", "certain"),
              left: "Today",
              right: "For a certain person, and with sources",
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
          at: at("c-graph", "graph"),
          name: "Graph",
          example: "plan → read → write",
          meaning: "Phase 6",
          tone: "blue",
        },
        {
          at: at("c-interrupt", "interrupt:"),
          name: "Interrupt",
          example: "waits for a person",
          meaning: "Phase 6",
          tone: "violet",
        },
        {
          at: at("c-memory", "checkpointer:"),
          name: "Checkpointer",
          example: "every step is saved",
          meaning: "Now in our database",
          tone: "green",
        },
        {
          at: at("c-person", "working"),
          name: "For whom?",
          example: "Jonas, Lena, Maria",
          meaning: "New today",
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
          at: at("w-prompt", "tell"),
          left: "“Don't show him anything secret”",
          right: "A request, not a lock",
          tone: "red",
        },
        {
          at: at("w-code", "never"),
          left: "The model never gets the text",
          right: "It can't give it away",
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
          at: at("a-card", "borrow"),
          left: "A borrowed card",
          right: "Of the person they work for",
          tone: "blue",
        },
        {
          at: at("a-door", "stays"),
          left: "Talked into something?",
          right: "The door stays closed",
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
          id: "p",
          x: 0,
          y: 200,
          w: 380,
          h: 130,
          tone: "blue",
          at: at("d-plan", "plan:"),
          title: "Plan",
          detail: "three questions",
        },
        {
          id: "a",
          x: 440,
          y: 200,
          w: 360,
          h: 130,
          tone: "amber",
          at: at("d-approve", "stops."),
          title: "Approve",
          detail: "a person says yes",
        },
        {
          id: "r1",
          x: 880,
          y: 0,
          w: 360,
          h: 120,
          tone: "violet",
          at: at("d-read", "question,"),
          title: "Read",
          detail: "search, note",
        },
        {
          id: "r2",
          x: 880,
          y: 205,
          w: 360,
          h: 120,
          tone: "violet",
          at: at("d-read", "note."),
          title: "Read",
          detail: "search, note",
        },
        {
          id: "r3",
          x: 880,
          y: 410,
          w: 360,
          h: 120,
          tone: "violet",
          at: at("d-read", "side"),
          title: "Read",
          detail: "search, note",
        },
        {
          id: "w",
          x: 1320,
          y: 200,
          w: 360,
          h: 130,
          tone: "green",
          at: at("d-write", "report."),
          title: "Write",
          detail: "then check the sources",
        },
        {
          id: "c",
          x: 440,
          y: 410,
          w: 360,
          h: 120,
          tone: "red",
          at: at("d-card", "card"),
          title: "The card",
          detail: "who is asking?",
        },
      ]}
      edges={[
        { from: "p", to: "a", at: at("d-approve", "stops."), tone: "amber" },
        { from: "a", to: "r1", at: at("d-read", "question,"), tone: "violet" },
        { from: "a", to: "r2", at: at("d-read", "note."), tone: "violet" },
        { from: "a", to: "r3", at: at("d-read", "side"), tone: "violet" },
        { from: "r1", to: "w", at: at("d-write", "report."), tone: "green" },
        { from: "r2", to: "w", at: at("d-write", "report."), tone: "green" },
        { from: "r3", to: "w", at: at("d-write", "report."), tone: "green" },
        { from: "c", to: "r3", at: at("d-card", "search."), tone: "red" },
      ]}
    />
  );
};

export const Code = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="assistant/agent.py"
      from={53}
      to={63}
      focus={[
        { lines: [54], at: at("k-config", "config."), tone: "blue" },
        { lines: [55, 56], at: at("k-search", "session"), tone: "violet" },
        { lines: [59], at: at("k-audit", "audit"), tone: "amber" },
        { lines: [60], at: at("k-note", "then"), tone: "green" },
        { lines: [63], at: at("k-note", "source"), tone: "green" },
      ]}
    />
  );
};

export const Lines = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="assistant/agent.py"
      from={74}
      to={86}
      focus={[
        { lines: [76], at: at("l-split", "cuts"), tone: "blue" },
        { lines: [77, 78], at: at("l-check", "number"), tone: "violet" },
        { lines: [79], at: at("l-check", "stay."), tone: "green" },
        { lines: [81, 82], at: at("l-drop", "nothing"), tone: "red" },
        { lines: [74], at: at("l-code", "plain"), tone: "amber" },
      ]}
    />
  );
};

export const TerminalTest = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("t-tests", "report.")}>
        <Demo
          filename="tests/test_report.py"
          from={9}
          to={20}
          focus={[
            { lines: [10, 11], at: at("t-tests", "without"), tone: "blue" },
            { lines: [15, 16], at: at("t-tests", "invented"), tone: "red" },
            { lines: [20], at: at("t-tests", "any"), tone: "violet" },
          ]}
        />
      </Layer>
      <Layer at={at("t-tests", "report.")}>
        <Terminals
          height={200}
          panes={[{ title: "Terminal", plays: [{ session: "test", step: 0, at: at("t-tests", "report.") }] }]}
        />
      </Layer>
    </>
  );
};

export const TerminalAsk = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={560}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "ask", step: 0, at: at("q-ask") },
            { session: "other", step: 0, at: at("q-lena") },
            { session: "approve", step: 0, at: at("q-approve") },
          ],
        },
      ]}
    />
  );
};

export const TerminalLena = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("r-audit") - 8}>
        <Terminals
          height={440}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "lena", step: 0, at: at("r-lena") },
                { session: "lena", step: 1, at: at("r-nothing") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("r-audit") - 8}>
        <Terminals
          height={600}
          panes={[{ title: "Terminal", plays: [{ session: "audit", step: 0, at: at("r-audit") - 8 }] }]}
        />
      </Layer>
    </>
  );
};

export const MistakeState = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-state", "state"),
          left: "Permissions in the saved state",
          right: "On Monday, he still has the old ones",
          tone: "red",
        },
        { at: at("m-state", "fresh,"), left: "Pass them in fresh", right: "With every call", tone: "green" },
      ]}
    />
  );
};

export const MistakeSuper = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        {
          at: at("m-super", "everything,"),
          left: "An agent that can read everything",
          right: "One clever PDF is enough",
          tone: "red",
        },
        {
          at: at("m-super", "isn't"),
          left: "The card of the person",
          right: "The door stays closed",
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
          at: at("m-trust", "exists."),
          left: "“There's a source”",
          right: "Checked by our code",
          tone: "green",
        },
        {
          at: at("m-trust", "really"),
          left: "“It really says that”",
          right: "A person has to look",
          tone: "amber",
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
        { at: at("e-task", "leave"), text: "Leave questions out when you approve" },
        { at: at("e-task", "example:"), text: "For example: without 2 and 3" },
        { at: at("e-pause", "two"), text: "Two changed lines" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};

export const Solution = () => {
  const { at } = useCues();
  return (
    <>
      <Layer at={0} until={at("o-run") - 8}>
        <Demo
          filename="solution/approve.py"
          from={10}
          to={20}
          focus={[
            { lines: [10], at: at("o-code", "numbers"), tone: "blue" },
            { lines: [19], at: at("o-code", "fall"), tone: "green" },
          ]}
        />
      </Layer>
      <Layer at={at("o-run") - 8} until={at("o-look", "study")}>
        <Terminals
          height={480}
          panes={[
            {
              title: "Terminal",
              plays: [
                { session: "solution", step: 0, at: at("o-run") - 8 },
                { session: "solution", step: 1, at: at("o-run", "leaves") },
              ],
            },
          ]}
        />
      </Layer>
      <Layer at={at("o-look", "study")}>
        <Phrases
          lines={[
            { at: at("o-look", "study"), text: "The study only tested 20 minutes", tone: "amber" },
            {
              at: at("o-look", "too"),
              text: "The source exists, but the sentence says too much",
              tone: "red",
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
        { at: at("z-one", "borrows"), text: "The agent borrows the permissions of the person" },
        { at: at("z-two", "never"), text: "Set by our program, and never by the model" },
        { at: at("z-three", "source."), text: "No sentence without a source, and a person still looks" },
      ]}
      next="API, streaming and evaluation"
      nextAt={at("z-next")}
    />
  );
};
