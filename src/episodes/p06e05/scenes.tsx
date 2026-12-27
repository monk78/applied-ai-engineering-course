import { AbsoluteFill } from "remotion";
import {
  Cards,
  Demo,
  Diagram,
  EpisodeTitle,
  ExerciseTasks,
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
      <EpisodeTitle kicker="Phase 6, episode 5" title="Persistence and memory" />
      <div style={{ position: "absolute", left: 120, top: 440, width: STAGE.width }}>
        <Rows
          split={760}
          rowHeight={118}
          rows={[
            {
              at: at("i-need", "remember"),
              left: "What you said yesterday",
              right: "Forgotten",
              tone: "red",
            },
            {
              at: at("i-need", "restarts"),
              left: "A restart in the middle",
              right: "Again from zero",
              tone: "red",
            },
            {
              at: at("i-plan", "save"),
              left: "One solution",
              right: "Save the state after every step",
              tone: "green",
            },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};
export const Concept = () => {
  const { at } = useCues();
  return (
    <Cards
      cards={[
        {
          at: at("c-check", "checkpoint"),
          name: "Checkpoint",
          example: "state after step 2",
          meaning: "A saved copy of the state",
          tone: "blue",
        },
        {
          at: at("c-saver", "checkpointer"),
          name: "Checkpointer",
          example: "PostgresSaver",
          meaning: "The part that saves it",
          tone: "violet",
        },
        {
          at: at("c-thread", "thread"),
          name: "Thread",
          example: "thread_id: monday",
          meaning: "One conversation",
          tone: "amber",
        },
        {
          at: at("c-store", "store"),
          name: "Store",
          example: "PostgresStore",
          meaning: "Across all conversations",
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
      split={700}
      rows={[
        {
          at: at("w-list", "list,"),
          left: "A list in the program",
          right: "Gone after a restart",
          tone: "red",
        },
        {
          at: at("w-many", "two"),
          left: "Two servers",
          right: "The second one knows nothing",
          tone: "amber",
        },
        { at: at("w-db", "database,"), left: "The database", right: "The same state for all", tone: "green" },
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
        { at: at("a-game", "saves"), left: "Saved after a level", right: "Checkpoint", tone: "blue" },
        { at: at("a-slot", "slots."), left: "A save slot", right: "Thread", tone: "amber" },
        {
          at: at("a-profile", "profile."),
          left: "Your profile",
          right: "Store",
          body: "The same in every game",
          tone: "green",
        },
      ]}
    />
  );
};
export const Architecture = () => {
  const { at, end } = useCues();
  const save = at("r-graph", "checkpoint");
  const store = at("r-long", "store.");
  return (
    <Diagram
      width={STAGE.width}
      height={540}
      nodes={[
        {
          id: "g",
          x: 0,
          y: 130,
          w: 380,
          h: 170,
          title: "Graph",
          detail: "step, step, step",
          tone: "violet",
          at: at("r-graph", "graph."),
        },
        {
          id: "d",
          x: 620,
          y: 130,
          w: 400,
          h: 170,
          title: "Checkpointer",
          detail: "short-term memory",
          tone: "blue",
          at: save,
          active: [[at("r-short"), end("r-short")]],
        },
        {
          id: "m",
          x: 1300,
          y: 30,
          w: 380,
          h: 140,
          title: "Thread monday",
          detail: "6 checkpoints",
          tone: "amber",
          at: at("r-thread", "Monday"),
        },
        {
          id: "t",
          x: 1300,
          y: 230,
          w: 380,
          h: 140,
          title: "Thread tuesday",
          detail: "3 checkpoints",
          tone: "amber",
          at: at("r-thread", "Tuesday"),
        },
        {
          id: "s",
          x: 620,
          y: 400,
          w: 400,
          h: 130,
          title: "Store",
          detail: "long-term memory",
          tone: "green",
          at: store,
        },
        {
          id: "u",
          x: 1300,
          y: 400,
          w: 380,
          h: 130,
          title: "User anna",
          detail: "Answer in French",
          tone: "green",
          at: at("r-long", "user,"),
        },
      ]}
      edges={[
        { from: "g", to: "d", at: save, tone: "blue", flow: [save + 20, end("r-graph")] },
        { from: "d", to: "m", at: at("r-thread", "Monday"), tone: "amber", exit: "right", enter: "left" },
        { from: "d", to: "t", at: at("r-thread", "Tuesday"), tone: "amber", exit: "right", enter: "left" },
        { from: "s", to: "u", at: at("r-long", "user,"), tone: "green" },
      ]}
    />
  );
};
export const CodeGraph = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="chat.py"
      from={14}
      to={29}
      focus={[
        { lines: [14, 15], at: at("k-state", "list"), tone: "green" },
        { lines: [18, 19, 20, 21, 22, 23], at: at("k-state", "node,"), tone: "violet" },
        { lines: [26, 27, 28, 29], at: at("k-nothing"), tone: "blue" },
      ]}
    />
  );
};
export const LinesSave = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="chat.py"
      from={31}
      to={38}
      focus={[
        { lines: [33], at: at("l-config"), tone: "amber" },
        { lines: [34, 35], at: at("l-saver"), tone: "blue" },
        { lines: [36], at: at("l-compile"), tone: "green" },
        { lines: [37], at: at("l-only"), tone: "violet" },
      ]}
    />
  );
};
export const TerminalChat = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={500}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "chat", step: 0, at: at("t-monday") },
            { session: "chat", step: 1, at: at("t-again") },
            { session: "chat", step: 2, at: at("t-tuesday") },
          ],
        },
      ]}
    />
  );
};
export const TerminalCrash = () => {
  const { at } = useCues();
  return (
    <>
      <Terminals
        height={400}
        panes={[
          {
            title: "Terminal",
            plays: [
              { session: "crash", step: 0, at: at("p-gone") - 40 },
              { session: "crash", step: 1, at: at("p-resume") },
            ],
          },
        ]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 450 }}>
        <Phrases
          lines={[{ at: at("p-none", "None"), text: "graph.invoke(None, config): go on", tone: "green" }]}
        />
      </div>
    </>
  );
};
export const TerminalStore = () => {
  const { at } = useCues();
  return (
    <Terminals
      height={400}
      panes={[
        {
          title: "Terminal",
          plays: [
            { session: "memory", step: 0, at: at("s-put", "save") },
            { session: "memory", step: 1, at: at("s-get") },
            { session: "memory", step: 2, at: at("s-ben") },
          ],
        },
      ]}
    />
  );
};
export const MistakeRam = () => {
  const { at } = useCues();
  return (
    <Rows
      split={620}
      rows={[
        { at: at("x-ram", "in-memory"), left: "InMemorySaver", right: "Good for tests", tone: "blue" },
        { at: at("x-ram", "restart,"), left: "After a restart", right: "Everything is gone", tone: "red" },
      ]}
    />
  );
};
export const MistakeThread = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("y-check", "guessed"),
          left: "A guessed thread ID",
          right: "A stranger's conversation",
          tone: "red",
        },
        {
          at: at("y-check", "Always"),
          left: "Always check",
          right: "Does it belong to this user?",
          tone: "green",
        },
      ]}
    />
  );
};
export const MistakeGrow = () => {
  const { at } = useCues();
  return (
    <Rows
      split={700}
      rows={[
        {
          at: at("z-long", "longer"),
          left: "Everything, every time",
          right: "Slow and expensive",
          tone: "red",
        },
        {
          at: at("z-cut", "summarise"),
          left: "Summarise, or cut",
          right: "Only what the model needs",
          tone: "green",
        },
        { at: at("z-cut", "delete"), left: "Old threads", right: "Delete them", tone: "blue" },
      ]}
    />
  );
};
export const Exercise = () => {
  const { at } = useCues();
  return (
    <ExerciseTasks
      tasks={[
        { at: at("e-task", "language"), text: "The chat knows the language, even in a new thread" },
        { at: at("e-hint", "Read"), text: "Hint: read the store first" },
        { at: at("e-hint", "rules."), text: "And put the fact into the rules" },
      ]}
      pauseAt={at("e-pause")}
    />
  );
};
export const Solution = () => {
  const { at } = useCues();
  return (
    <Demo
      filename="language.py"
      from={6}
      to={10}
      focus={[
        { lines: [7, 8], at: at("o-read"), tone: "blue" },
        { lines: [9], at: at("o-read", "nothing,"), tone: "amber" },
        { lines: [10], at: at("o-rules"), tone: "green" },
      ]}
    />
  );
};
export const Summary = () => {
  const { at } = useCues();
  return (
    <Recap
      points={[
        { at: at("u-one"), text: "A checkpointer saves the state after every step" },
        { at: at("u-two"), text: "A thread remembers a conversation" },
        { at: at("u-two", "store"), text: "A store remembers a user" },
      ]}
      next="Human in the loop"
      nextAt={at("u-next", "human,")}
    />
  );
};
